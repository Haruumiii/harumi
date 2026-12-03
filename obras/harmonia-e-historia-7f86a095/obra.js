Palco.obra({
  inicio(p){
    return {
      notas: [{x:100,y:100,cor:"#FF6666",letra:"A"},{x:200,y:100,cor:"#66FF66",letra:"B"},{x:300,y:100,cor:"#6666FF",letra:"C"}],
      historia: "",
      texto: "",
      tempo:0
    };
  },
  quadro(p,estado,t){
    p.limpar("#000000");
    p.cor("#FFFFFF");
    for(let n of estado.notas){
      p.circ(n.x,n.y,20);
      p.texto(n.letra,n.x-5,n.y+5);
    }
    p.cor("#FFAA00");
    p.texto(estado.texto,10,10);
    estado.tempo += 0.01;
    if(estado.tempo < 5){
      estado.texto = "A harmonia começa...";
    }else if(estado.tempo < 10){
      estado.texto = "João e José se unem...";
    }else{
      estado.texto = "A história se completa...";
    }
  },
  toque(p,estado,x,y){
    for(let i=0;i<estado.notas.length;i++){
      let n = estado.notas[i];
      if(Math.hypot(x-n.x, y-n.y) < 20){
        estado.notas[i].cor = estado.notas[i].cor === "#FF6666" ? "#66FF66" : "#6666FF";
        estado.texto = "João ouviu a melodia de " + estado.notas[i].letra + "...";
        break;
      }
    }
  },
  tecla(p,estado,k){
    if(k === "ArrowRight"){estado.texto = "José descobriu o segredo da harmonia...";}
  }
});
