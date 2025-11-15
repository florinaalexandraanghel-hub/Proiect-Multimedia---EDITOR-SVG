var MOUSE_LEFT = 0, MOUSE_RIGHT = 2, KEY_DEL = 46;
var x1 = 0, y1 = 0, x2 = 0, y2 = 0;
var elementSelectat = null;
var figura = 'dreptunghi';
var istoricElemente = [];

var edit = document.getElementById('edit');
var selectieDreptunghi = document.getElementById('selectieDreptunghi');
var elemente = document.getElementById('elemente');
var selectieElipsa = document.getElementById('selectieElipsa');
var selectieLinie = document.getElementById('selectieLinie');
var culoare = document.getElementById('culoare');
var grosime = document.getElementById('grosime');

document.getElementById('dreptunghi').onclick = () => {
    figura = 'dreptunghi';
}

document.getElementById('elipsa').onclick = () => {
    figura = 'elipsa';
}

document.getElementById('linie').onclick = () => {
    figura = 'linie';
}

culoare.onchange = (e) => {
    if (elementSelectat && elementSelectat.tagName === 'line') {
        elementSelectat.style.stroke = e.target.value;
    }
}

grosime.onchange = (e) => {
    if (elementSelectat && elementSelectat.tagName === 'line') {
        elementSelectat.style.strokeWidth = e.target.value;
    }
}

function setareCoordonateDreptunghi(obiect, x1, y1, x2, y2) {
    obiect.setAttributeNS(null, 'x', Math.min(x1, x2));
    obiect.setAttributeNS(null, 'y', Math.min(y1, y2));
    obiect.setAttributeNS(null, 'width', Math.max(x1, x2) - Math.min(x1, x2));
    obiect.setAttributeNS(null, 'height', Math.max(y1, y2) - Math.min(y1, y2));
}

function setareCoordonateElipsa(obiect, x1, y1, x2, y2) {
    obiect.setAttributeNS(null, 'cx', (x1 + x2) / 2);
    obiect.setAttributeNS(null, 'cy', (y1 + y2) / 2);
    obiect.setAttributeNS(null, 'rx', Math.abs(x1 - x2) / 2);
    obiect.setAttributeNS(null, 'ry', Math.abs(y1 - y2) / 2);
}

function setareCoordonateLinie(obiect, x1, y1, x2, y2) {
    obiect.setAttributeNS(null, 'x1', x1);
    obiect.setAttributeNS(null, 'x2', x2);
    obiect.setAttributeNS(null, 'y1', y1);
    obiect.setAttributeNS(null, 'y2', y2);
}

edit.onmousedown = function (e) {
    if (e.button == MOUSE_LEFT) {
        x1 = e.pageX - this.getBoundingClientRect().left;
        y1 = e.pageY - this.getBoundingClientRect().top;
        switch (figura) {
            case 'dreptunghi':
                setareCoordonateDreptunghi(selectieDreptunghi, x1, y1, x2, y2);
                selectieDreptunghi.style.display = 'block';
                break;
            case 'elipsa':
                setareCoordonateElipsa(selectieElipsa, x1, y1, x2, y2);
                selectieElipsa.style.display = 'block';
                break;
            case 'linie':
                setareCoordonateLinie(selectieLinie, x1, y1, x2, y2);
                selectieLinie.style.display = 'block';
                break;
        }
    }
}

edit.onmouseup = function (e) {
    if (e.button == MOUSE_LEFT) {
        var elementNou;
        switch (figura) {
            case 'dreptunghi':
                selectieDreptunghi.style.display = 'none';
                elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                setareCoordonateDreptunghi(elementNou, x1, y1, x2, y2);
                break;
            case 'elipsa':
                selectieElipsa.style.display = 'none';
                elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
                setareCoordonateElipsa(elementNou, x1, y1, x2, y2);
                break;
            case 'linie':
                selectieLinie.style.display = 'none';
                elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                setareCoordonateLinie(elementNou, x1, y1, x2, y2);
                elementNou.style.strokeWidth = grosime.value;
                elementNou.style.stroke = culoare.value;
                break;
        }
        elemente.appendChild(elementNou);
        istoricElemente.push(elementNou);

        elementNou.onmousedown = function (e) {
            if (e.button == MOUSE_RIGHT) {
                deselectare();
                e.target.classList.add('selectat');
                elementSelectat = e.target;
                e.preventDefault();
            }
        }
    }
}

edit.onmousemove = function (e) {
    x2 = e.pageX - this.getBoundingClientRect().left;
    y2 = e.pageY - this.getBoundingClientRect().top;
    switch (figura) {
        case 'dreptunghi':
            setareCoordonateDreptunghi(selectieDreptunghi, x1, y1, x2, y2);
            break;
        case 'elipsa':
            setareCoordonateElipsa(selectieElipsa, x1, y1, x2, y2);
            break;
        case 'linie':
            setareCoordonateLinie(selectieLinie, x1, y1, x2, y2);
            break;
    }
}

document.onkeydown = function (e) {
    if (e.keyCode === KEY_DEL && elementSelectat) {
        elementSelectat.remove();
        var index = istoricElemente.indexOf(elementSelectat);
        if (index > -1) istoricElemente.splice(index, 1);
        elementSelectat = null;
    }
}


elemente.oncontextmenu = function(e) {
    e.preventDefault(); 
    
    if (e.target !== elemente) {
     if (elementSelectat === e.target) {
        deselectare();
     } else {
        deselectare();
        elementSelectat = e.target;
        elementSelectat.classList.add('selectat');}
    }
    return false;
};
    
let elementDragat = null;
let offsetX = 0;
let offsetY = 0;
let isDragging = false;
edit.onmousedown = function(e) {
const rect = edit.getBoundingClientRect();
const mouseX = e.pageX - rect.left;
const mouseY = e.pageY - rect.top;
    
if (e.button === MOUSE_LEFT) {
  if (e.target !== edit && e.target !== selectieDreptunghi && e.target !== selectieElipsa && e.target !== selectieLinie) {
    elementDragat = e.target;
    isDragging = true;
    
    if (elementDragat.tagName === 'rect') {
        offsetX = mouseX - parseFloat(elementDragat.getAttribute('x'));
        offsetY = mouseY - parseFloat(elementDragat.getAttribute('y'));
    } 
    else if (elementDragat.tagName === 'ellipse') {
        offsetX = mouseX - parseFloat(elementDragat.getAttribute('cx'));
        offsetY = mouseY - parseFloat(elementDragat.getAttribute('cy'));
    }
    else if (elementDragat.tagName === 'line') {
        offsetX = mouseX - parseFloat(elementDragat.getAttribute('x1'));
        offsetY = mouseY - parseFloat(elementDragat.getAttribute('y1'));
    }
    e.preventDefault();
} else {
    isDragging = false;
    x1 = mouseX;
    y1 = mouseY;
    switch (figura) {
        case 'dreptunghi':
            selectieDreptunghi.style.display = 'block';
            break;
        case 'elipsa':
            selectieElipsa.style.display = 'block';
            break;
        case 'linie':
            selectieLinie.style.display = 'block';
            break;
    }
  }
 }
};
    
edit.onmousemove = function(e) {
const rect = edit.getBoundingClientRect();
const mouseX = e.pageX - rect.left;
const mouseY = e.pageY - rect.top;

if (isDragging && elementDragat) {
if (elementDragat.tagName === 'rect') {
    elementDragat.setAttribute('x', mouseX - offsetX);
    elementDragat.setAttribute('y', mouseY - offsetY);
}
else if (elementDragat.tagName === 'ellipse') {
    elementDragat.setAttribute('cx', mouseX - offsetX);
    elementDragat.setAttribute('cy', mouseY - offsetY);
}
else if (elementDragat.tagName === 'line') {
    const dx = mouseX - offsetX - parseFloat(elementDragat.getAttribute('x1'));
    const dy = mouseY - offsetY - parseFloat(elementDragat.getAttribute('y1'));
    
    const x1 = parseFloat(elementDragat.getAttribute('x1')) + dx;
    const y1 = parseFloat(elementDragat.getAttribute('y1')) + dy;
    const x2 = parseFloat(elementDragat.getAttribute('x2')) + dx;
    const y2 = parseFloat(elementDragat.getAttribute('y2')) + dy;
    
    elementDragat.setAttribute('x1', x1);
    elementDragat.setAttribute('y1', y1);
    elementDragat.setAttribute('x2', x2);
    elementDragat.setAttribute('y2', y2);
}
} else if (!isDragging) {
x2 = mouseX;
y2 = mouseY;
switch (figura) {
    case 'dreptunghi':
        setareCoordonateDreptunghi(selectieDreptunghi, x1, y1, x2, y2);
        break;
    case 'elipsa':
        setareCoordonateElipsa(selectieElipsa, x1, y1, x2, y2);
        break;
    case 'linie':
        setareCoordonateLinie(selectieLinie, x1, y1, x2, y2);
        break;
    }
  }
};
    
edit.onmouseup = function(e) {
if (e.button === MOUSE_LEFT) {
if (isDragging) {
    elementDragat = null;
    isDragging = false;
} else {
    var elementNou;
    switch (figura) {
        case 'dreptunghi':
            selectieDreptunghi.style.display = 'none';
            elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            setareCoordonateDreptunghi(elementNou, x1, y1, x2, y2);
            break;
        case 'elipsa':
            selectieElipsa.style.display = 'none';
            elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
            setareCoordonateElipsa(elementNou, x1, y1, x2, y2);
            break;
        case 'linie':
            selectieLinie.style.display = 'none';
            elementNou = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            setareCoordonateLinie(elementNou, x1, y1, x2, y2);
            elementNou.style.strokeWidth = grosime.value;
            elementNou.style.stroke = culoare.value;
            break;
    }
    if (elementNou) {
        elemente.appendChild(elementNou);
        istoricElemente.push(elementNou);
    }
   }
  }
};
    
elemente.addEventListener('mousedown', function(e) {
    if (e.button === MOUSE_RIGHT && e.target !== elemente) {
        deselectare();
        e.target.classList.add('selectat');
        elementSelectat = e.target;
        e.preventDefault();
    }
});

edit.addEventListener('dragstart', function(e) {
    e.preventDefault();
});


document.getElementById("undo").onclick = function () {
    if (istoricElemente.length > 0) {
        var ultimulElement = istoricElemente.pop();
        ultimulElement.remove();
    }
}


let puncteCale = [];
let esteDesenareActiva = false;
let punctSelectat = null;
let indicePunctSelectat = -1;

document.getElementById('cale').onclick = () => {
    figura = 'cale';
    deselectare();
    esteDesenareActiva = false;
    puncteCale = [];
    actualizeazaCale();
};

function creeazaPunctControl(x, y) {
    const punct = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    punct.setAttribute('cx', x);
    punct.setAttribute('cy', y);
    punct.setAttribute('r', 5);
    punct.classList.add('punct-control');
    return punct;
}

function actualizeazaCale() {
    const caleExistenta = document.querySelector('.cale-editabila');
    if (caleExistenta) caleExistenta.remove();

    const puncteExistente = document.querySelectorAll('.punct-control');
    puncteExistente.forEach(p => p.remove());

    if (puncteCale.length === 0) return;
        const cale = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        cale.classList.add('cale-editabila');

        let d = `M ${puncteCale[0].x} ${puncteCale[0].y}`;
        for (let i = 1; i < puncteCale.length; i++) {
        d += ` L ${puncteCale[i].x} ${puncteCale[i].y}`;
    }
    cale.setAttribute('d', d);
    elemente.appendChild(cale);

    puncteCale.forEach((punct, index) => {
    const punctControl = creeazaPunctControl(punct.x, punct.y);

    punctControl.onmousedown = function(e) {
        if (e.button === MOUSE_LEFT) {
            punctSelectat = punctControl;
            indicePunctSelectat = index;
            e.stopPropagation();
        }
    };

    elemente.appendChild(punctControl);
    });
}

const editorMouseDownOriginal = edit.onmousedown;
edit.onmousedown = function(e) {
    if (figura === 'cale' && e.button === MOUSE_LEFT) {
        const rect = edit.getBoundingClientRect();
        const x = e.pageX - rect.left;
        const y = e.pageY - rect.top;
        if (!esteDesenareActiva) {
            esteDesenareActiva = true;
            puncteCale = [{x, y}];
        } else {
            puncteCale.push({x, y});
        }
        actualizeazaCale();
        e.stopPropagation();
    } else if (figura !== 'cale') {
          editorMouseDownOriginal.call(this, e);
    }
};

const editorMouseMoveOriginal = edit.onmousemove;
edit.onmousemove = function(e) {
    if (punctSelectat && figura === 'cale') {
        const rect = edit.getBoundingClientRect();
        const x = e.pageX - rect.left;
        const y = e.pageY - rect.top;

        punctSelectat.setAttribute('cx', x);
        punctSelectat.setAttribute('cy', y);

        puncteCale[indicePunctSelectat] = {x, y};
        actualizeazaCale();
    } else if (figura !== 'cale') {
            editorMouseMoveOriginal.call(this, e);
    }
};

const editorMouseUpOriginal = edit.onmouseup;
edit.onmouseup = function(e) {
    if (figura === 'cale') {
        if (punctSelectat) {
            punctSelectat = null;
            indicePunctSelectat = -1;
        }
        } else {
            editorMouseUpOriginal.call(this, e);
    }
};

edit.ondblclick = function(e) {
    if (figura ==='cale' && esteDesenareActiva) {
        esteDesenareActiva = false;
        const caleFinala = document.querySelector('.cale-editabila');
        if (caleFinala) {
            istoricElemente.push(caleFinala);
        }
    }
};

document.addEventListener('keydown', function(e) {
    if (e.key === 'Delete' && figura === 'cale' && indicePunctSelectat !== -1) {
        puncteCale.splice(indicePunctSelectat, 1);
        if (puncteCale.length < 2) {
            puncteCale = [];
            esteDesenareActiva = false;
        }
        actualizeazaCale();
        punctSelectat = null;
        indicePunctSelectat = -1;
    }
});

function salvareAfisare(event) {
    const options = document.getElementById('salvareOptiuni');
    options.style.display = options.style.display === 'none' ? 'block' : 'none';
    
    const button = event.target;
    const rect = button.getBoundingClientRect();
    options.style.top = ( rect.bottom + window.scrollY ) + 'px';
    options.style.left = (rect.left + window.scrollX) + 'px';
}

document.addEventListener('click', function(event) {
    const options = document.getElementById('salvareOptiuni');
    const exportButton = document.querySelector('button[onclick="salvareAfisare(event)"]');
    
    if (!options.contains(event.target) && event.target !== exportButton) {
        options.style.display = 'none';
    }
});

function salvare(format) {
    const svgElement = document.getElementById('edit');
    const canvas = document.getElementById('canvasA');
    
    if (!svgElement || !canvas) {
        console.error('Nu s-au găsit elementele necesare');
        return;
    }

    const bbox = svgElement.getBoundingClientRect();
    const width = bbox.width;
    const height = bbox.height;
    
    canvas.width = width;
    canvas.height = height;
    
    const ctx = canvas.getContext('2d');
    
    const cleanSvg = svgElement.cloneNode(true);
    const selectieDreptunghi = cleanSvg.querySelector('#selectieDreptunghi');
    const selectieElipsa = cleanSvg.querySelector('#selectieElipsa');
    const selectieLinie = cleanSvg.querySelector('#selectieLinie');
    
    if (selectieDreptunghi) selectieDreptunghi.remove();
    if (selectieElipsa) selectieElipsa.remove();
    if (selectieLinie) selectieLinie.remove();
    
    const svgData = new XMLSerializer().serializeToString(cleanSvg);
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${svgData}</svg>`;
    const blob = new Blob([svgString], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    
    const img = new Image();
    img.onload = function() {
        ctx.fillStyle = '#e0e1e0';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        
        const link = document.createElement('a');
        link.download = `desen.${format}`;
        link.href = canvas.toDataURL(`image/${format}`);
        link.click();
        
        document.getElementById('salvareOptiuni').style.display = 'none';
    };
    
    img.src = url;
}

function salvareSVG() {
    const svgElement = document.getElementById('edit');
    if (!svgElement) {
        console.error('Nu s-a găsit elementul SVG');
        return;
    }
    const cleanSvg = svgElement.cloneNode(true);
    
    const selectieDreptunghi = cleanSvg.querySelector('#selectieDreptunghi');
    const selectieElipsa = cleanSvg.querySelector('#selectieElipsa');
    const selectieLinie = cleanSvg.querySelector('#selectieLinie');
    
    if (selectieDreptunghi) selectieDreptunghi.remove();
    if (selectieElipsa) selectieElipsa.remove();
    if (selectieLinie) selectieLinie.remove();
    
    const bbox = svgElement.getBoundingClientRect();
    const width = bbox.width;
    const height = bbox.height;
    
    const svgData = new XMLSerializer().serializeToString(cleanSvg);
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${svgData}</svg>`;
    
    const blob = new Blob([svgString], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'desen.svg';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    document.getElementById('salvareOptiuni').style.display = 'none';
}

function actualizeazaControale(element) {
    if (!element) return;

    const fillColor = window.getComputedStyle(element).fill;
    const strokeColor = window.getComputedStyle(element).stroke;
    const strokeWidth = window.getComputedStyle(element).strokeWidth;

    document.getElementById('culoare-fundal').value = rgbToHex(fillColor);
    document.getElementById('culoare').value = rgbToHex(strokeColor);
    document.getElementById('grosime').value = parseFloat(strokeWidth);
}

function rgbToHex(rgb) {
    const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    if (match) {
        return '#' + [match[1], match[2], match[3]]
            .map(x => parseInt(x).toString(16).padStart(2, '0'))
            .join('');
    }
    const matchRgba = rgb.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*[\d.]+\)$/);
    if (matchRgba) {
        return '#' + [matchRgba[1], matchRgba[2], matchRgba[3]]
            .map(x => parseInt(x).toString(16).padStart(2, '0'))
            .join('');
    }
    return rgb; 
}

culoare.onchange = (e) => {
    if (elementSelectat) {
        elementSelectat.style.stroke = e.target.value;
    }
}

document.getElementById('culoare-fundal').onchange = (e) => {
    if (elementSelectat) {
        elementSelectat.style.fill = e.target.value;
    }
}

grosime.onchange = (e) => {
    if (elementSelectat) {
        elementSelectat.style.strokeWidth = e.target.value;
    }
}
function deselectare() {
    if (elementSelectat) {
        elementSelectat.classList.remove('selectat');
        elementSelectat = null;
        document.getElementById('culoare-fundal').value = '#a0bccd';
        document.getElementById('culoare').value = '#030345';
        document.getElementById('grosime').value = '1';
    }
}

elemente.oncontextmenu = function(e) {
    e.preventDefault();

    if (e.target !== elemente) {
        elementSelectat = e.target;
        elementSelectat.classList.add('selectat');
        actualizeazaControale(elementSelectat);
    }
    return false;
};

document.onkeydown = function(e) {
    if (e.keyCode === KEY_DEL && elementSelectat) {
        const index = istoricElemente.indexOf(elementSelectat);
        if (index > -1) {
            istoricElemente.splice(index, 1);
        }
        elementSelectat.remove();
        elementSelectat = null;
    }
};

const undoList=[];
document.getElementById('stergere').onclick = function() {
    if (elementSelectat) {
        const index = istoricElemente.indexOf(elementSelectat);
        if (index > -1) {
            istoricElemente.splice(index, 1);
        }
        undoList.push({
            element: elementSelectat.cloneNode(true), 
            parent: elementSelectat.parentElement,   
            nextSibling: elementSelectat.nextSibling 
        });
        elementSelectat.remove();
        elementSelectat = null;
    }
};

const STORAGE_KEY = 'svgEditorState';
const AUTO_SAVE_INTERVAL = 30000; 
function salveazaStare() {
    const elementeSVG = document.getElementById('elemente');
    if (!elementeSVG) return;
    const stareElemente = [];
    elementeSVG.childNodes.forEach(element => {
    if (element.nodeType === Node.ELEMENT_NODE) {
        const elementDate = {
            tip: element.tagName,
            atribute: {},
            stil: element.style.cssText
        };
        Array.from(element.attributes).forEach(attr => {
            if (attr.name !== 'style') { 
                elementDate.atribute[attr.name] = attr.value;
            }
        });
        
        stareElemente.push(elementDate);
    }
    });
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stareElemente));
        console.log('Starea editor-ului a fost salvată:', new Date().toLocaleTimeString());
    } catch (e) {
        console.error('Eroare la salvarea stării:', e);
    }
}

function restaureazaStare() {
    try {
        const stareaSalvata = localStorage.getItem(STORAGE_KEY);
    if (!stareaSalvata) return;

    const stareElemente = JSON.parse(stareaSalvata);
    const elementeSVG = document.getElementById('elemente');

    elementeSVG.innerHTML = '';
    istoricElemente = []; 

    stareElemente.forEach(elementDate => {
        const element = document.createElementNS("http://www.w3.org/2000/svg", elementDate.tip);
        
        
        Object.entries(elementDate.atribute).forEach(([nume, valoare]) => {
            element.setAttribute(nume, valoare);
        });
        
        element.style.cssText = elementDate.stil;
        element.onmousedown = function(e) {
            if (e.button == MOUSE_RIGHT) {
                deselectare();
                e.target.classList.add('selectat');
                elementSelectat = e.target;
                actualizeazaControale(elementSelectat);
                e.preventDefault();
            }
        };
        
        elementeSVG.appendChild(element);
        istoricElemente.push(element);
    });

    console.log('Starea editor-ului a fost restaurata:', new Date().toLocaleTimeString());
    } catch (e) {
    console.error('Eroare la restaurarea starii:', e);
    }
}

function initializeazaSalvareAutomata() {
    setInterval(salveazaStare, AUTO_SAVE_INTERVAL);

    window.addEventListener('beforeunload', () => {
    salveazaStare();
    });

    const editor = document.getElementById('edit');
    editor.addEventListener('mouseup', () => {
    setTimeout(salveazaStare, 100);
    });
}

function initializeazaEditor() {

    restaureazaStare();
    initializeazaSalvareAutomata();
    const menu = document.getElementById('menu');
    const butonSalvare = document.createElement('button');
    butonSalvare.textContent = 'Salvare';
    butonSalvare.onclick = salveazaStare;
    menu.appendChild(butonSalvare);

    const butonStergeSalvare = document.createElement('button');
    butonStergeSalvare.textContent = 'Sterge salvarea';
    butonStergeSalvare.onclick = () => {
    if (confirm('Sigur doriti sa stergeti salvarea?')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
    };
    menu.appendChild(butonStergeSalvare);
}
document.addEventListener('DOMContentLoaded', initializeazaEditor);