document.addEventListener('DOMContentLoaded', () => {

    // 1. Capturar elementos do HTML
    const colunasInput = document.getElementById('colunas');
    const linhasInput = document.getElementById('linhas');
    const corInput = document.getElementById('cor');
    const gridContainer = document.getElementById('grid-container');
    const downloadBtn = document.getElementById('download-btn');

    // A matriz (array 2D) que armazenará o desenho do usuário
    let gridData = [];
    const cellSize = 10; // Tamanho de cada célula em mm (pode ser ajustado)

    // 2. Função principal para criar a grade
    function createGrid() {
        const colunas = parseInt(colunasInput.value);
        const linhas = parseInt(linhasInput.value);

        // Reinicia a matriz e o HTML
        gridData = new Array(linhas).fill(null).map(() => new Array(colunas).fill('none'));
        gridContainer.innerHTML = '';
        gridContainer.style.gridTemplateColumns = `repeat(${colunas}, ${cellSize}px)`;
        gridContainer.style.width = `${colunas * cellSize}px`;
        gridContainer.style.height = `${linhas * cellSize}px`;

        for (let j = 0; j < linhas; j++) {
            for (let i = 0; i < colunas; i++) {
                const cell = document.createElement('div');
                cell.classList.add('grid-cell');
                cell.dataset.row = j;
                cell.dataset.col = i;
                // Adiciona o evento de clique para pintar a célula
                cell.addEventListener('click', handleCellClick);
                gridContainer.appendChild(cell);
            }
        }
    }

    // 3. Função para pintar a célula ao clicar
    function handleCellClick(event) {
        const cell = event.target;
        const cor = corInput.value;
        const row = cell.dataset.row;
        const col = cell.dataset.col;

        cell.style.backgroundColor = cor;
        gridData[row][col] = cor;
    }

    // 4. Função para gerar e baixar o SVG
    function gerarSVG() {
        const colunas = parseInt(colunasInput.value);
        const linhas = parseInt(linhasInput.value);
        const svgWidth = colunas * cellSize;
        const svgHeight = linhas * cellSize;

        let rects = '';
        for (let j = 0; j < linhas; j++) {
            for (let i = 0; i < colunas; i++) {
                const cor = gridData[j][i];
                if (cor && cor !== 'none') {
                    const x = i * cellSize;
                    const y = j * cellSize;
                    rects += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${cor}" stroke="#ccc" stroke-width="0.1" />`;
                }
            }
        }

        const svgContent = `<?xml version="1.0" standalone="no"?>
            <svg width="${svgWidth}px" height="${svgHeight}px" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">
                ${rects}
            </svg>
        `;

        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'diagrama-ponto-cruz.svg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Adiciona os eventos
    colunasInput.addEventListener('input', createGrid);
    linhasInput.addEventListener('input', createGrid);
    downloadBtn.addEventListener('click', gerarSVG);

    // Cria a grade inicial
    createGrid();
});