import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'



// cena 
const cena = new THREE.Scene()
cena.background = new THREE.Color('#dedede')

// camera 

const cam = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    .1,
    1000
);

cam.position.z = 4;

// renderizador 

const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth,window.innerHeight);
const divMain = document.querySelector('main');
divMain.appendChild(renderizador.domElement)


// IMPORTANTO MODELO 3D PRONTO DA BIBLIOTECA THREE JS

const loader = new GLTFLoader();
let objeto = null;
let mixer = null

loader.load("minecraft_animated_wither_boss.glb", 

    (objetoCarregado)=>{
        objeto = objetoCarregado.scene;
        objeto.position.y = -1.5,
        objeto.rotation.y = 3.2,
        cena.add(objeto);

        mixer = new THREE.AnimationMixer(objeto);


     const action = mixer.clipAction(objetoCarregado.animations[1]);
        action.play();
        document.querySelector('.pause').onclick = ()=> action.paused = true ;
        document.querySelector('.play').onclick = ()=> action.paused = false ;

    },
    undefined,
    (erro)=> console.log(erro + 'ERROUUUUUUUUU'),

)


// luz 

const luz = new THREE.AmbientLight('white',.2);
const luzdirecional = new THREE.DirectionalLight('white',8);
luzdirecional.position.set(5,5,5);


// RELOGIO 

const clock = new THREE.Clock();

// FUNÇÃO DE ANIMAR
function animar(){
    const deltaTime = clock.getDelta();

    if (mixer !== null){
        mixer.update(deltaTime);
    }

    requestAnimationFrame(animar);
    renderizador.render(cena,cam);

}
cena.add(luzdirecional)

animar();





