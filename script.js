document.addEventListener('DOMContentLoaded', () => {

    const colunasInput = document.getElementById('colunas');
    const linhasInput = document.getElementById('linhas');
    const distanciaInput = document.getElementById('distancia');
    const raioInput = document.getElementById('raio');
    const corLinhaInput = document.getElementById('cor-linha');
    const unidadeSelect = document.getElementById('unidade');
    const bordaTipoSelect = document.getElementById('borda-tipo');
    const bordaDistanciaInput = document.getElementById('borda-distancia');
    const corBordaSelect = document.getElementById('cor-borda');
    const filenameInput = document.getElementById('filename');
    const svgContainer = document.getElementById('svg-container');
    const downloadBtn = document.getElementById('download-btn');
    const printBtn = document.getElementById('print-btn'); // Novo botão

    const espessuraLinha = 0.1;

    function getValues() {
        const unidade = unidadeSelect.value;
        const conversao = (unidade === 'in') ? 25.4 : 1;

        const valores = {
            colunas: parseInt(colunasInput.value),
            linhas: parseInt(linhasInput.value),
            distancia: parseFloat(distanciaInput.value) * conversao,
            raioFuro: parseFloat(raioInput.value) * conversao,
            cor: corLinhaInput.value,
            bordaTipo: bordaTipoSelect.value,
            bordaDistancia: parseFloat(bordaDistanciaInput.value) * conversao,
            corBorda: corBordaSelect.value
        };
        return valores;
    }

    function gerarSVG() {
        const valores = getValues();

        if (isNaN(valores.colunas) || valores.colunas < 1 || isNaN(valores.linhas) || valores.linhas < 1 || isNaN(valores.raioFuro) || valores.raioFuro <= 0 || isNaN(valores.bordaDistancia) || valores.bordaDistancia < 0) {
            svgContainer.innerHTML = '';
            return;
        }

        const larguraGrid = (valores.colunas - 1) * valores.distancia + 2 * (valores.raioFuro + espessuraLinha / 2);
        const alturaGrid = (valores.linhas - 1) * valores.distancia + 2 * (valores.raioFuro + espessuraLinha / 2);

        const espacamentoBorda = valores.bordaDistancia;
        const larguraFinal = larguraGrid + espacamentoBorda * 2 + espessuraLinha;
        const alturaFinal = alturaGrid + espacamentoBorda * 2 + espessuraLinha;
    
        let borda = '';
        if (valores.bordaTipo === 'quadrada') {
            borda = `<rect x="${espessuraLinha / 2}" y="${espessuraLinha / 2}" width="${larguraFinal - espessuraLinha}" height="${alturaFinal - espessuraLinha}" stroke="${valores.corBorda}" stroke-width="${espessuraLinha}" fill="none" />`;
        } else if (valores.bordaTipo === 'arredondada') {
            const raioArredondado = 5;
            borda = `<rect x="${espessuraLinha / 2}" y="${espessuraLinha / 2}" width="${larguraFinal - espessuraLinha}" height="${alturaFinal - espessuraLinha}" stroke="${valores.corBorda}" stroke-width="${espessuraLinha}" fill="none" rx="${raioArredondado}" ry="${raioArredondado}" />`;
        }
        
        let circles = '';
        for (let j = 0; j < valores.linhas; j++) {
            for (let i = 0; i < valores.colunas; i++) {
                const x = i * valores.distancia + valores.raioFuro + espessuraLinha / 2 + espacamentoBorda;
                const y = j * valores.distancia + valores.raioFuro + espessuraLinha / 2 + espacamentoBorda;
                circles += `<circle cx="${x}" cy="${y}" r="${valores.raioFuro}" stroke="${valores.cor}" stroke-width="${espessuraLinha}" fill="none" />`;
            }
        }

        const svgContent = `
            <svg width="100%" height="auto" viewBox="0 0 ${larguraFinal} ${alturaFinal}" xmlns="http://www.w3.org/2000/svg">
                ${borda}
                ${circles}
            </svg>
        `;

        svgContainer.innerHTML = svgContent;
    }

    colunasInput.addEventListener('input', gerarSVG);
    linhasInput.addEventListener('input', gerarSVG);
    distanciaInput.addEventListener('input', gerarSVG);
    raioInput.addEventListener('input', gerarSVG);
    unidadeSelect.addEventListener('change', gerarSVG);
    corLinhaInput.addEventListener('change', gerarSVG);
    bordaTipoSelect.addEventListener('change', gerarSVG);
    bordaDistanciaInput.addEventListener('input', gerarSVG);
    corBordaSelect.addEventListener('change', gerarSVG);
    filenameInput.addEventListener('input', () => {});

    // Lógica para o botão de impressão
    printBtn.addEventListener('click', () => {
        const svgElement = svgContainer.querySelector('svg');
        if (!svgElement) return; // Não faz nada se não houver SVG
        
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write('<html><head><title>Imprimir SVG</title></head><body>');
        printWindow.document.write(svgElement.outerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    });

    // Lógica para o botão de download
    downloadBtn.addEventListener('click', () => {
        const svgElement = svgContainer.querySelector('svg');
        let svgCode = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>' + svgElement.outerHTML;

        const blob = new Blob([svgCode], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');

        let filename = filenameInput.value.trim();
        if (filename === '') {
            filename = 'furos-ponto-cruz';
        }
        a.download = `${filename}.svg`;

        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    gerarSVG();
});