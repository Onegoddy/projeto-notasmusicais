function tocasom(idElementAudio){
    const elemnto = document.querySelector(idElementAudio);
    if(elemnto && elemnto.localName === 'audio'){
        elemnto.play();
        
    }else{
        console.log('Elemento não encontrado');
    }

}

const listaDeTeclas = document.querySelectorAll('.tecla');

for (let contador = 0;contador < listaDeTeclas.length;contador++){
    const tecla = listaDeTeclas[contador];
    const instrumento = tecla.classList[1];
    const idAudio = `#som_${instrumento}`
    tecla.classList[1];
    tecla.onclick = function (){
        tocasom(idAudio);
    }
    tecla.onkeydown = function(e){
        if (e.code === 'Space' || e.code === 'Enter'){
            tecla.classList.add('ativa');
        }
    }
    tecla.onkeyup = function(){
        tecla.classList.remove('ativa');
    }
    
}
