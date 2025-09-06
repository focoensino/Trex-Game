var trex, trexCorrendo, chao, imagemChao, subchao;
var nuvem, imagemNuvem;
var cacto, imagemCacto1, imagemCacto2, imagemCacto3, imagemCacto4, imagemCacto5, imagemCacto6;
var escolherCacto, tempoJogo
var trexColidiu, fimDeJogo,reiniciar
var somPulo, somMorrendo, somCheckPoint

const jogar = 1
const encerrar = 0
var estadoJogo = jogar
var tempoJogo = 0

  

function preload(){
  
 trexCorrendo = loadAnimation("trex1.png","trex2.png","trex3.png")
  
  trexColidiu = loadAnimation("trex_collided.png")
  
  imagemChao = loadImage("ground2.png")
  
  imagemNuvem = loadImage("cloud.png")
    
  imagemCacto1 = loadImage("obstacle1.png")
  imagemCacto2 = loadImage("obstacle2.png")
  imagemCacto3 = loadImage("obstacle3.png")
  imagemCacto4 = loadImage("obstacle4.png")
  imagemCacto5 = loadImage("obstacle5.png")
  imagemCacto6 = loadImage("obstacle6.png")
  
  imagemFim = loadImage("gameOver.png")
  imagemReiniciar = loadImage("restart.png")
  
  somPulo = loadSound("jump.mp3")
  somMorrendo = loadSound("die.mp3")
  somCheckPoint = loadSound("checkPoint.mp3")
  
}

function setup() {
   createCanvas(600,200)
//criando o sprite do trex- colocando a animação  
  trex = createSprite(50,100,20,40)
  trex.addAnimation("correndo",trexCorrendo)
  trex.addAnimation("colidiu", trexColidiu)
  trex.scale = 0.5
//criando o sprite do chao e colocando a imagem
  chao = createSprite(200,180,500,10)
  chao.addImage("chao", imagemChao)
//criando o subchao e deixando ele invisível 
  subchao = createSprite(200,190,500,10)
  subchao.visible = false
  
  fimDeJogo = createSprite(300,80,30,30)
  fimDeJogo.addImage("fimdejogo",imagemFim)
  fimDeJogo.scale = 0.5
  reiniciar = createSprite (300, 120,30,30)
  reiniciar.addImage("reiniciar",imagemReiniciar)
  reiniciar.scale = 0.5
  
  trex.setCollider("circle",0,0,40)
  trex.debug = false   

  grupoDeCactos = new Group()
  grupoDeNuvens = new Group()
  
  
} 

function draw() {
  background(180)
  
  text("Tempo: "+ tempoJogo,500,30)
  
  if(estadoJogo == jogar){
  
  tempoJogo=tempoJogo+1
    

    
  if(tempoJogo % 100 == 0){
    somCheckPoint.play()
  }
    
  chao.velocityX = -5
    
    chao.velocityX = -(3 + tempoJogo / 100)
    
  if(chao.x < 0){
  chao.x = chao.width / 2   
  }
    
  if(keyDown("space") && trex.y > 161){
    trex.velocityY = - 15
      somPulo.play()
  }  
    
    trex.velocityY = trex.velocityY + 0.5  
  
    
    if(grupoDeCactos.isTouching(trex)){
      trex.changeAnimation("colidiu",trexColidiu)
      estadoJogo = encerrar
      somMorrendo.play()
    }
    
    fimDeJogo.visible = false
    reiniciar.visible = false
    trex.velocityY = trex.velocityY + 0.5
    GerarNuvens()
    GerarCactos() 
    trex.collide(subchao)
    
  }else if (estadoJogo == encerrar){
    chao.velocityX = 0
    
    fimDeJogo.visible = true
    reiniciar.visible = true
    
    grupoDeNuvens.setVelocityXEach(0)
    grupoDeCactos.setVelocityXEach(0) 
    
    grupoDeNuvens.setLifetimeEach(-1)
    grupoDeCactos.setLifetimeEach(-1)
    
    
    
    trex.velocityY = 0
       
  }
  
  if(mousePressedOver(reiniciar)   ){
    restart()
  }  
  drawSprites()
}


function restart (){
  estadoJogo = jogar
  tempoJogo = 0
  fimDeJogo.visible = false
  reiniciar.visible = false
  
  
  grupoDeNuvens.destroyEach()
  grupoDeCactos.destroyEach() 
  trex.changeAnimation("correndo",trexCorrendo)
    
}


function GerarNuvens(){
if(frameCount % 90 == 0){
nuvem = createSprite(600,100, 50,  10)
nuvem.velocityX = -3
  
nuvem.addAnimation("nuvem passando", imagemNuvem)
nuvem.y = Math.round(random(60, 100))

  nuvem.depth = trex.depth
  
  
  trex.depth = trex.depth + 1
  
  
  nuvem.scale = 0.4
  
  grupoDeNuvens.add(nuvem);
  
}
}

function GerarCactos(){
if(frameCount % 90 == 0){
  cacto =  createSprite(600,165,10,40)
  cacto.velocityX = -(3 + tempoJogo / 100)
  cacto.velocityX = -5  
  
  escolherCacto = Math.round(random(1,6))
  
  switch(escolherCacto){
    case 1 : cacto.addImage(imagemCacto1);
      break;
    case 2 : cacto.addImage(imagemCacto2);
      break; 
    case 3 : cacto.addImage(imagemCacto3);
      break;
    case 4 : cacto.addImage(imagemCacto4);
      break;
    case 5 : cacto.addImage(imagemCacto5);
      break; 
    case 6 : cacto.addImage(imagemCacto6);
      break;
    default : break
  }
    
  cacto.scale = 0.4 
  cacto.lifetime = 300
      
 grupoDeCactos.add(cacto)
  
  }
}