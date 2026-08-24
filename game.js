/* =========================================
   3D BATTLE ARENA
   ========================================= */


/* Scene */

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);

scene.fog = new THREE.Fog(
    0x87ceeb,
    60,
    220
);


/* Camera */

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    500
);


/* Renderer */

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);


/* =========================================
   LIGHTING
   ========================================= */

const sunlight = new THREE.DirectionalLight(
    0xffffff,
    2
);

sunlight.position.set(
    50,
    100,
    50
);

sunlight.castShadow = true;

scene.add(sunlight);


const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.5
);

scene.add(ambientLight);


/* =========================================
   GROUND
   ========================================= */

const groundGeometry =
    new THREE.PlaneGeometry(
        250,
        250
    );


const groundMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x3b7a3b
    });


const ground =
    new THREE.Mesh(
        groundGeometry,
        groundMaterial
    );


ground.rotation.x =
    -Math.PI / 2;

ground.receiveShadow = true;

scene.add(ground);


/* =========================================
   MAP
   ========================================= */

function createBuilding(
    x,
    z,
    width,
    height,
    depth
) {

    const geometry =
        new THREE.BoxGeometry(
            width,
            height,
            depth
        );


    const material =
        new THREE.MeshStandardMaterial({
            color: 0x777777
        });


    const building =
        new THREE.Mesh(
            geometry,
            material
        );


    building.position.set(
        x,
        height / 2,
        z
    );


    building.castShadow = true;

    building.receiveShadow = true;

    scene.add(building);

}


createBuilding(
    -35,
    -25,
    25,
    15,
    25
);


createBuilding(
    35,
    -30,
    30,
    20,
    20
);


createBuilding(
    -40,
    35,
    20,
    12,
    30
);


createBuilding(
    40,
    35,
    25,
    18,
    25
);


/* Walls */

function createWall(
    x,
    z,
    width,
    depth
) {

    const geometry =
        new THREE.BoxGeometry(
            width,
            3,
            depth
        );


    const material =
        new THREE.MeshStandardMaterial({
            color: 0x555555
        });


    const wall =
        new THREE.Mesh(
            geometry,
            material
        );


    wall.position.set(
        x,
        1.5,
        z
    );


    wall.castShadow = true;

    scene.add(wall);

}


createWall(
    0,
    -60,
    120,
    3
);


createWall(
    0,
    60,
    120,
    3
);


createWall(
    -60,
    0,
    3,
    120
);


createWall(
    60,
    0,
    3,
    120
);


/* =========================================
   TREES
   ========================================= */

function createTree(x, z) {

    const trunk =
        new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.8,
                1,
                5
            ),
            new THREE.MeshStandardMaterial({
                color: 0x6b3e26
            })
        );


    trunk.position.set(
        x,
        2.5,
        z
    );


    trunk.castShadow = true;

    scene.add(trunk);


    const leaves =
        new THREE.Mesh(
            new THREE.SphereGeometry(
                3.5,
                16,
                16
            ),
            new THREE.MeshStandardMaterial({
                color: 0x176b2c
            })
        );


    leaves.position.set(
        x,
        7,
        z
    );


    leaves.castShadow = true;

    scene.add(leaves);

}


createTree(-20, 15);

createTree(20, 20);

createTree(-20, -5);

createTree(25, -5);

createTree(0, 35);


/* =========================================
   PLAYER
   ========================================= */

function createCharacter(
    color
) {

    const character =
        new THREE.Group();


    /* Body */

    const body =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                1.4,
                2.2,
                0.8
            ),
            new THREE.MeshStandardMaterial({
                color: color
            })
        );


    body.position.y = 2.5;

    body.castShadow = true;

    character.add(body);


    /* Head */

    const head =
        new THREE.Mesh(
            new THREE.SphereGeometry(
                0.65,
                20,
                20
            ),
            new THREE.MeshStandardMaterial({
                color: 0xffc9a9
            })
        );


    head.position.y = 4.1;

    head.castShadow = true;

    character.add(head);


    /* Left arm */

    const arm1 =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                0.45,
                1.8,
                0.45
            ),
            new THREE.MeshStandardMaterial({
                color: color
            })
        );


    arm1.position.set(
        -1,
        2.5,
        0
    );


    arm1.rotation.z = -0.15;

    arm1.castShadow = true;

    character.add(arm1);


    /* Right arm */

    const arm2 =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                0.45,
                1.8,
                0.45
            ),
            new THREE.MeshStandardMaterial({
                color: color
            })
        );


    arm2.position.set(
        1,
        2.5,
        0
    );


    arm2.rotation.z = 0.15;

    arm2.castShadow = true;

    character.add(arm2);


    /* Left leg */

    const leg1 =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                0.5,
                2,
                0.55
            ),
            new THREE.MeshStandardMaterial({
                color: 0x222222
            })
        );


    leg1.position.set(
        -0.4,
        0.9,
        0
    );


    leg1.castShadow = true;

    character.add(leg1);


    /* Right leg */

    const leg2 =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                0.5,
                2,
                0.55
            ),
            new THREE.MeshStandardMaterial({
                color: 0x222222
            })
        );


    leg2.position.set(
        0.4,
        0.9,
        0
    );


    leg2.castShadow = true;

    character.add(leg2);


    return character;

}


const player =
    createCharacter(
        0x2196f3
    );


player.position.set(
    0,
    0,
    20
);


scene.add(player);


/* Camera position */

camera.position.set(
    0,
    5,
    28
);


/* =========================================
   ENEMIES
   ========================================= */

let enemies = [];


function createEnemy(
    x,
    z
) {

    const enemy =
        createCharacter(
            0xd32f2f
        );


    enemy.position.set(
        x,
        0,
        z
    );


    enemy.userData.health = 100;

    enemy.userData.isEnemy = true;

    scene.add(enemy);

    enemies.push(enemy);

}


createEnemy(
    -25,
    -15
);


createEnemy(
    25,
    -20
);


createEnemy(
    -35,
    25
);


/* =========================================
   WEAPONS
   ========================================= */

const weapons = {

    knife: {
        name: "🔪 Knife",
        damage: 100,
        range: 4
    },

    pistol: {
        name: "🔫 Pistol",
        damage: 40,
        range: 80
    },

    rifle: {
        name: "🔫 Rifle",
        damage: 70,
        range: 150
    }

};


let currentWeapon =
    weapons.knife;


/* =========================================
   WEAPON SWITCHING
   ========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "1") {

            currentWeapon =
                weapons.knife;

            updateWeaponDisplay();

        }


        if (event.key === "2") {

            currentWeapon =
                weapons.pistol;

            updateWeaponDisplay();

        }


        if (event.key === "3") {

            currentWeapon =
                weapons.rifle;

            updateWeaponDisplay();

        }

    }
);


function updateWeaponDisplay() {

    document.getElementById(
        "weapon"
    ).textContent =
        currentWeapon.name;

}


updateWeaponDisplay();


/* =========================================
   PLAYER MOVEMENT
   ========================================= */

const keys = {};

document.addEventListener(
    "keydown",
    function(event) {

        keys[event.key.toLowerCase()] =
            true;

    }
);


document.addEventListener(
    "keyup",
    function(event) {

        keys[event.key.toLowerCase()] =
            false;

    }
);


function updatePlayer() {

    const speed = 0.25;


    if (keys["w"]) {

        player.position.z -= speed;

    }


    if (keys["s"]) {

        player.position.z += speed;

    }


    if (keys["a"]) {

        player.position.x -= speed;

    }


    if (keys["d"]) {

        player.position.x += speed;

    }


    /* Keep player inside map */

    player.position.x =
        THREE.MathUtils.clamp(
            player.position.x,
            -55,
            55
        );


    player.position.z =
        THREE.MathUtils.clamp(
            player.position.z,
            -55,
            55
        );

}


/* =========================================
   SHOOTING
   ========================================= */

const raycaster =
    new THREE.Raycaster();


const mouse =
    new THREE.Vector2();


document.addEventListener(
    "click",
    function(event) {

        if (
            event.target.tagName ===
            "BUTTON"
        ) {

            return;

        }


        shoot();

    }
);


function shoot() {

    mouse.x = 0;

    mouse.y = 0;


    raycaster.setFromCamera(
        mouse,
        camera
    );


    const targets =
        [];


    enemies.forEach(
        function(enemy) {

            enemy.traverse(
                function(child) {

                    if (
                        child.isMesh
                    ) {

                        targets.push(
                            child
                        );

                    }

                }
            );

        }
    );


    const hits =
        raycaster.intersectObjects(
            targets,
            false
        );


    if (
        hits.length === 0
    ) {

        return;

    }


    const hit =
        hits[0].object;


    let enemy =
        hit.parent;


    while (
        enemy &&
        !enemy.userData.isEnemy
    ) {

        enemy =
            enemy.parent;

    }


    if (!enemy) {

        return;

    }


    enemy.userData.health -=
        currentWeapon.damage;


    if (
        enemy.userData.health <= 0
    ) {

        killEnemy(enemy);

    }

}


/* =========================================
   KILL ENEMY
   ========================================= */

let kills = 0;


function killEnemy(enemy) {

    scene.remove(enemy);


    enemies =
        enemies.filter(
            function(item) {

                return item !== enemy;

            }
        );


    kills++;


    document.getElementById(
        "kills"
    ).textContent =
        kills;


    /*
       After a kill, the player
       gets the next weapon.
    */

    if (
        currentWeapon ===
        weapons.knife
    ) {

        currentWeapon =
            weapons.pistol;

    }

    else if (
        currentWeapon ===
        weapons.pistol
    ) {

        currentWeapon =
            weapons.rifle;

    }

    else {

        currentWeapon =
            weapons.knife;

    }


    updateWeaponDisplay();


    /*
       Spawn a new enemy
    */

    setTimeout(
        function() {

            if (
                gameRunning
            ) {

                createEnemy(
                    (Math.random() * 80) - 40,
                    (Math.random() * 80) - 40
                );

            }

        },
        1000
    );

}


/* =========================================
   ENEMY AI
   ========================================= */

let health = 100;

let gameRunning = true;


function updateEnemies() {

    enemies.forEach(
        function(enemy) {

            const distance =
                enemy.position.distanceTo(
                    player.position
                );


            /*
               Enemy slowly moves toward player
            */

            if (
                distance > 4
            ) {

                enemy.lookAt(
                    player.position.x,
                    enemy.position.y,
                    player.position.z
                );


                const direction =
                    new THREE.Vector3();


                direction.subVectors(
                    player.position,
                    enemy.position
                );


                direction.normalize();


                enemy.position.x +=
                    direction.x * 0.025;


                enemy.position.z +=
                    direction.z * 0.025;

            }

            else {

                health -= 0.05;

                updateHealth();

            }

        }
    );

}


/* =========================================
   HEALTH
   ========================================= */

function updateHealth() {

    health =
        Math.max(
            0,
            health
        );


    document.getElementById(
        "health"
    ).textContent =
        Math.floor(health);


    if (
        health <= 0
    ) {

        endGame();

    }

}


/* =========================================
   CAMERA
   ========================================= */

function updateCamera() {

    const targetX =
        player.position.x;


    const targetZ =
        player.position.z + 10;


    camera.position.x +=
        (targetX - camera.position.x) *
        0.08;


    camera.position.z +=
        (targetZ - camera.position.z) *
        0.08;


    camera.position.y =
        7;


    camera.lookAt(
        player.position.x,
        2.5,
        player.position.z - 8
    );

}


/* =========================================
   GAME OVER
   ========================================= */

function endGame() {

    gameRunning = false;


    document.getElementById(
        "final-kills"
    ).textContent =
        kills;


    document.getElementById(
        "game-over"
    ).style.display =
        "block";

}


/* =========================================
   RESTART
   ========================================= */

function restartGame() {

    location.reload();

}


/* =========================================
   ANIMATION LOOP
   ========================================= */

function animate() {

    requestAnimationFrame(
        animate
    );


    if (
        gameRunning
    ) {

        updatePlayer();

        updateEnemies();

        updateCamera();

    }


    renderer.render(
        scene,
        camera
    );

}


animate();


/* =========================================
   WINDOW RESIZE
   ========================================= */

window.addEventListener(
    "resize",
    function() {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;


        camera.updateProjectionMatrix();


        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);