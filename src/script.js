import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Timer } from 'three/addons/misc/Timer.js'
import GUI from 'lil-gui'
import { Sky } from 'three/addons/objects/Sky.js'
import songurl from '/sounds/bass.mp3'
import { texture } from 'three/tsl'

// Audio setup
const audio = new Audio(songurl)
audio.loop = true
audio.volume = 0.065

console.log(Sky)
/**
 * Base
 */
// Debug
const gui = new GUI()
//textures loader
const texturesLoader = new THREE.TextureLoader()
const doorColorTexture = texturesLoader.load('./door/color.jpg')
const doorAlphaTexture = texturesLoader.load('./door/alpha.jpg')
const doorAmbientOcclusionTexture = texturesLoader.load('./door/ambientOcclusion.jpg')
const doorHeightTexture = texturesLoader.load('./door/height.jpg')
const doorNormalTexture = texturesLoader.load('./door/normal.jpg')
const doorMetalnessTexture = texturesLoader.load('./door/metalness.jpg')
const doorRoughnessTexture = texturesLoader.load('./door/roughness.jpg')
//floor texture needs more maps
const alphafloorTexture = texturesLoader.load('./floor/alpha.jpg')
const floornormaltexture = texturesLoader.load('./floor/burned_ground_01_nor_gl_1k.jpg')
const floordisplacementtexture = texturesLoader.load('./floor/burned_ground_01_disp_1k.jpg')
const floorcolortexture = texturesLoader.load('./floor/burned_ground_01_diff_1k.jpg')
const floorARMtexture = texturesLoader.load('./floor/burned_ground_01_arm_1k.jpg')
//wall doesnt need displacement
const wallcolortexture = texturesLoader.load('./walls/red_brick_plaster_patch_02_diff_1k.jpg')
const wallnormaltexture = texturesLoader.load('./walls/red_brick_plaster_patch_02_nor_gl_1k.jpg')
const wallartmtexture = texturesLoader.load('./walls/red_brick_plaster_patch_02_arm_1k.jpg')
//roof
const roofcolortexture = texturesLoader.load('./roof/clay_roof_tiles_03_diff_1k.jpg')
const roofnormaltexture = texturesLoader.load('./roof/clay_roof_tiles_03_nor_gl_1k.jpg')
const roofartmtexture = texturesLoader.load('./roof/clay_roof_tiles_03_arm_1k.jpg')
//bushes
const bushcolortexture = texturesLoader.load('./bushes/leaves_forest_ground_diff_1k.jpg')
const bushnormaltexture = texturesLoader.load('./bushes/leaves_forest_ground_nor_gl_1k.jpg')
const busharmtexture = texturesLoader.load('./bushes/leaves_forest_ground_arm_1k.jpg')
//grave
const gravecolortexture = texturesLoader.load('./grave/stone_tiles_02_diff_1k.jpg')
const gravenormaltexture = texturesLoader.load('./grave/stone_tiles_02_diff_1k.jpg')
const gravearmtexture = texturesLoader.load('./grave/stone_tiles_02_arm_1k.jpg')
const gravedisplacementtexture = texturesLoader.load('./grave/stone_tiles_02_disp_1k.jpg')

const scare = texturesLoader.load('./whatges.jpg')
scare.colorSpace = THREE.SRGBColorSpace
bushcolortexture.colorSpace = THREE.SRGBColorSpace
// bushnormaltexture.colorSpace = THREE.SRGBColorSpace
// busharmtexture.colorSpace = THREE.SRGBColorSpace
// wallnormaltexture.colorSpace = THREE.SRGBColorSpace
// wallartmtexture.colorSpace = THREE.SRGBColorSpace
// floorARMtexture.colorSpace = THREE.SRGBColorSpace
// floornormaltexture.colorSpace = THREE.SRGBColorSpace
// floordisplacementtexture.colorSpace = THREE.SRGBColorSpace
wallcolortexture.colorSpace = THREE.SRGBColorSpace
floorcolortexture.colorSpace = THREE.SRGBColorSpace
roofcolortexture.colorSpace = THREE.SRGBColorSpace


//roofs doesn need wrapT
roofcolortexture.repeat.set(3,1)
roofcolortexture.wrapS = THREE.RepeatWrapping
// roofcolortexture.wrapT = THREE.RepeatWrapping

roofnormaltexture.repeat.set(3,1)
roofnormaltexture.wrapS = THREE.RepeatWrapping
// roofnormaltexture.wrapT = THREE.RepeatWrapping

roofartmtexture.repeat.set(3,1)
roofartmtexture.wrapS = THREE.RepeatWrapping
// roofartmtexture.wrapT = THREE.RepeatWrapping

//
gravecolortexture.colorSpace = THREE.SRGBColorSpace
gravecolortexture.repeat.set(4,1)
gravecolortexture.wrapS = THREE.RepeatWrapping
gravecolortexture.wrapT = THREE.RepeatWrapping

// gravenormaltexture.repeat.set(4,1)
// gravenormaltexture.wrapS = THREE.RepeatWrapping
// gravenormaltexture.wrapT = THREE.RepeatWrapping

// gravearmtexture.repeat.set(4,1)
// gravearmtexture.wrapS = THREE.RepeatWrapping
// gravearmtexture.wrapT = THREE.RepeatWrapping
//


floorcolortexture.repeat.set(8,8)
floorcolortexture.wrapS = THREE.RepeatWrapping
floorcolortexture.wrapT = THREE.RepeatWrapping

floornormaltexture.repeat.set(8,8)
floornormaltexture.wrapS = THREE.RepeatWrapping
floornormaltexture.wrapT = THREE.RepeatWrapping

floordisplacementtexture.repeat.set(8,8)
floordisplacementtexture.wrapS = THREE.RepeatWrapping
floordisplacementtexture.wrapT = THREE.RepeatWrapping

floorARMtexture.repeat.set(8,8)
floorARMtexture.wrapS = THREE.RepeatWrapping
floorARMtexture.wrapT = THREE.RepeatWrapping
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Start audio on user interaction
window.addEventListener('click', () => {
    if (audio.paused) {
        audio.play()
    }
}, { once: true })

// Scene
const scene = new THREE.Scene()

/**
 * House
 */
// Temporary sphere
// const sphere = new THREE.Mesh(
//     new THREE.SphereGeometry(1, 32, 32),
//     new THREE.MeshStandardMaterial({ roughness: 0.7 })
// )
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20,100,100),
    //alphamap texture only shows white parts and makes black parts transparent, always makesure transparent is true
    new THREE.MeshStandardMaterial({ 
        roughness: 0.7 , 
       
        alphaMap : alphafloorTexture, 
        transparent : true, 
        normalMap : floornormaltexture,
        displacementMap : floordisplacementtexture,
        displacementScale : 0.5,
        map : floorcolortexture,
        aoMap : floorARMtexture,
        aoMapIntensity :3,
        metalnessMap : floorARMtexture,
        roughnessMap : floorARMtexture,
        displacementBias : -0.2
        
    
    })
)
// gui.add(floor.material, 'displacementScale').min(0).max(1).step(0.001).name('floor displacement')
// gui.add(floor.material , 'displacementBias').min(-1).max(1).step(0.001).name('floor displacement bias')
floor.rotation.x = - Math.PI * 0.5
floor.position.y = 0
scene.add(floor)
// scene.add(sphere)
// group for house
const house = new THREE.Group()
scene.add(house)
// walls 
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 4),
    new THREE.MeshStandardMaterial({ 
        color: '#4a3b36', 
        roughness: 0.5,
        map : wallcolortexture,
        normalMap : wallnormaltexture,
        aoMap : wallartmtexture,
        aoMapIntensity : 2,
        metalnessMap : wallartmtexture,
        roughnessMap : wallartmtexture
      }))
    walls.position.y = 0 + 1.5
house.add(walls)
// roof
const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 2, 4),
    new THREE.MeshStandardMaterial({ 
        color: '#4a3b36',
        roughness: 0.7 ,
        map : roofcolortexture,
        normalMap : roofnormaltexture,
        aoMap : roofartmtexture,
        aoMapIntensity : 2,
        metalnessMap : roofartmtexture,
        roughnessMap : roofartmtexture

    }))
    roof.position.y = 4
    roof.rotation.y = Math.PI / 4
house.add(roof)
//door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 3),
    new THREE.MeshStandardMaterial({ 
        color: '#4f4f49', 
        roughness: 0.7 , 
        map : doorColorTexture
        , alphaMap : doorAlphaTexture,
        transparent : true,
        aoMap : doorAmbientOcclusionTexture,
        aoMapIntensity : 2,
        displacementMap : doorHeightTexture,
        displacementScale : 0.1,
        normalMap : doorNormalTexture,
        metalnessMap : doorMetalnessTexture,
        roughnessMap : doorRoughnessTexture
    }))
    door.position.y = 1.25  
    door.position.z = 2.01
house.add(door)
// bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ 
    color: '#89c854',
    map : bushcolortexture,
    normalMap : bushnormaltexture,
    aoMap : busharmtexture,
    aoMapIntensity : 2,
    metalnessMap : busharmtexture,
    roughnessMap : busharmtexture
})

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(1, 0.2, 2.2)
bush1.rotation.x = - 0.75

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.6, 0.1, 2.1)
bush2.rotation.x = - 0.75

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-1.5, 0.1, 2.2)
bush3.rotation.x = - 0.75

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-1.2, 0.05, 2.6)
bush4.rotation.x = - 0.75

house.add(bush1, bush2, bush3, bush4)

//graves
const graves = new THREE.Group()
scene.add(graves)
const gravegeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2) // 0.6 = width, 0.8 = height, 0.2 = depth
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#3e4a38'
    , map : gravecolortexture,
    normalMap : gravenormaltexture,
    aoMap : gravearmtexture,
    aoMapIntensity : 2,
    metalnessMap : gravearmtexture,
    roughnessMap : gravearmtexture,
    // displacementMap : gravedisplacementtexture,
    // displacementScale : 0.1
})
for (let i =0; i<30; i++) // Create 30 graves around the house
{   
    const grave = new THREE.Mesh(gravegeometry, graveMaterial)
    const angle = Math.random() * Math.PI * 2 // Random angle in radians (0 to 2π = full circle)
    const radius = 4 + Math.random() * 6 // Random radius between 4 and 10 units from center
    const x = Math.sin(angle) * radius // Calculate x position using circular coordinates
    const z = Math.cos(angle) * radius // Calculate z position using circular coordinates
    const offsetX = (Math.random() - 0.5) * 0.4 // Random offset between -0.2 and 0.2 for irregular placement
    const offsetZ = (Math.random() - 0.5) * 0.4 // Random offset between -0.2 and 0.2 for irregular placement
    grave.position.set(x + offsetX, 0.3, z + offsetZ) // Position grave: 0.3 = half height above ground
    grave.rotation.y = (Math.random() - 0.5) * 0.4 // Random y-axis rotation between -0.2 and 0.2 radians
    grave.rotation.z = (Math.random() - 0.5) * 0.4 // Random z-axis rotation between -0.2 and 0.2 radians (tilt)
    graves.add(grave)
  
    console.log(i)
}
/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('red', 2)
scene.add(ambientLight)

// Directional light
const directionalLight = new THREE.DirectionalLight('#dc9149', 1)
directionalLight.position.set(3, 2, -8)
    scene.add(directionalLight)
    // const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 1)
    // scene.add(directionalLightHelper)
//cameralight
/**
const 

 * Sizes
 */
const doorlight = new THREE.PointLight('#c97610',15)
doorlight.position.set(0, 3, 2.2)

scene.add(doorlight)
// const doorlighthelper = new THREE.PointLightHelper(doorlight, 0.3)
// scene.add(doorlighthelper)


const ghostgroup = new THREE.Group()
scene.add(ghostgroup)
const ghost1 = new THREE.PointLight('#ffffff', 1, 3)

// const ghost1helper = new THREE.PointLightHelper(ghost1, 0.3)
// scene.add(ghost1helper)

const ghost2 = new THREE.PointLight('#ffffff', 1, 3)

// const ghost2helper = new THREE.PointLightHelper(ghost2, 0.3)
// scene.add(ghost2helper)

const ghost3 = new THREE.PointLight('#ffffff', 1, 3)
// const ghost3helper = new THREE.PointLightHelper(ghost3, 0.3)
// scene.add(ghost3helper)

const ghost4 = new THREE.PointLight('#ffffff', 1, 3)

// const ghost4helper = new THREE.PointLightHelper(ghost4, 0.3)
// scene.add(ghost4helper)

const ghost5 = new THREE.PointLight('#ffffff', 1, 3)
// const ghost5helper = new THREE.PointLightHelper(ghost5, 0.3)
// scene.add(ghost5helper)
ghostgroup.add(ghost1, ghost2, ghost3, ghost4, ghost5)
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.5, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true
controls.maxPolarAngle = Math.PI / 2 - 0.1 // Prevent camera from going below the horizon (slightly above horizontal)
controls.minDistance = 4 // Minimum zoom distance
controls.maxDistance = 15 // Maximum zoom distance


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
//shadow for lights
doorlight.castShadow = true
ghost1.castShadow = true
ghost2.castShadow = true
ghost3.castShadow = true
ghost4.castShadow = true
ghost5.castShadow = true
//shadow map size
// doorlight.shadow.mapSize.width = 256
// doorlight.shadow.mapSize.height = 256
// doorlight.shadow.camera.far = 7

ghost1.shadow.mapSize.width = 256
ghost1.shadow.mapSize.height = 256
ghost1.shadow.camera.far = 7

ghost2.shadow.mapSize.width = 256
ghost2.shadow.mapSize.height = 256
ghost2.shadow.camera.far = 7

ghost3.shadow.mapSize.width = 256
ghost3.shadow.mapSize.height = 256
ghost3.shadow.camera.far = 7

ghost4.shadow.mapSize.width = 256
ghost4.shadow.mapSize.height = 256
ghost4.shadow.camera.far = 7

ghost5.shadow.mapSize.width = 256
ghost5.shadow.mapSize.height = 256
ghost5.shadow.camera.far = 7
//enable shadows for objects
walls.castShadow = true
walls.receiveShadow = true
roof.castShadow = true
// roof.receiveShadow = true

floor.receiveShadow = true
// graves.castShadow = true
// graves.receiveShadow = true
//enable shadows  for each grave or group
for (const grave of graves.children)
{
    grave.castShadow = true
    grave.receiveShadow = true
}

bush1.castShadow = true
bush2.castShadow = true
bush3.castShadow = true
bush4.castShadow = true
directionalLight.castShadow = true
directionalLight.shadow.mapSize.width = 256 
directionalLight.shadow.mapSize.height = 256
directionalLight.shadow.camera.far = 20
directionalLight.shadow.camera.top = 8  
directionalLight.shadow.camera.right = 8
directionalLight.shadow.camera.left = -8
directionalLight.shadow.camera.bottom = -8
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 20
/**
 * 
c
 * Animate
 */

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ map: scare })
)
scene.add(cube)
const sky = new Sky()
sky.scale.set(100,100,100)
scene.add(sky)
gui.hide()
sky.material.uniforms['turbidity'].value = 10
sky.material.uniforms['rayleigh'].value = 3
sky.material.uniforms['mieCoefficient'].value = 0.1
sky.material.uniforms['mieDirectionalG'].value = 0.95
sky.material.uniforms['sunPosition'].value.set(0.3, -0.038, -0.97)
//helper for sky
scene.fog = new THREE.Fog('#03343f',1 , 15)

/**
 * Animate
 */




const timer = new Timer()

const tick = () =>
{
    // Timer
    timer.update()
    const elapsedTime = timer.getElapsed()
    
    ghost1.position.x = Math.cos(elapsedTime * 0.5) * 4
    ghost1.position.z = Math.sin(elapsedTime * 0.5) * 4
    ghost1.position.y = Math.sin(elapsedTime * 3) / 1
    
    ghost2.position.x = Math.cos(-elapsedTime * 0.32) * 5
    ghost2.position.z = Math.sin(-elapsedTime * 0.32) * 5
    ghost2.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime * 2.5) 

    ghost3.position.x = Math.cos(elapsedTime * 0.18) * (7 + Math.sin(elapsedTime * 0.32))
    ghost3.position.z = Math.sin(elapsedTime * 0.18) * (7 + Math.sin(elapsedTime * 0.5))
    ghost3.position.y = Math.sin(elapsedTime * 5) + Math.sin(elapsedTime * 2.5)

    ghost4.position.x = Math.cos(-elapsedTime * 0.25) * 6
    ghost4.position.z = Math.sin(-elapsedTime * 0.25) * 6
    ghost4.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime * 3)

    ghost5.position.x = Math.cos(elapsedTime * 0.15) * 8
    ghost5.position.z = Math.sin(elapsedTime * 0.15) * 8
    ghost5.position.y = Math.sin(elapsedTime * 5) + Math.sin(elapsedTime * 2)

    // Lantern flickering effect on door light
    const flickerIntensity = 15 + Math.sin(elapsedTime * 10) * 0.5 + Math.random() * 3
    doorlight.intensity = flickerIntensity
    cube.rotation.y = elapsedTime * 0.1
    cube.rotation.x = elapsedTime * 0.1
    cube.position.y =  Math.abs(Math.sin(elapsedTime * 3)) // bounce effect
    cube.scale.set(2 + Math.abs(Math.sin(elapsedTime * 3)) * 0.3, 2 + Math.abs(Math.sin(elapsedTime * 3)) * 0.3,2 + Math.abs(Math.sin(elapsedTime * 3)) * 0.3)

    // ghostgroup.rotation.y = elapsedTime * 1
    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()