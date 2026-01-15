<script setup>
</script>
<template>
    <div id="supporter" class="text-center text-lg-start text-muted">
        <section>
            <h1>Supporters</h1>
            <div class="carousel">
                <!-- Prima serie -->
                <div class="Images-Row">
                    <img width="500" src="../assets/Supporters/xr2learn.png" alt="xr2learn.png">
                    <img src="../assets/Supporters/lsgroup.png" alt="lsgroup.png">
                    <img width="200" src="../assets/Supporters/f65.png" alt="f65.png">
                    <img width="500" src="../assets/Supporters/manufacturing.png" alt="manufacturing.png">
                </div>
                <div class="Images-Row">
                    <img width="300" src="../assets/Supporters/cnit.png" alt="cnit.png">
                    <img src="../assets/Supporters/eadtu.jpg" alt="eadtu.jpg">
                    <img width="200" src="../assets/Supporters/hellenic.png" alt="hellenic.png">
                    <img width="200" style="margin-bottom: 2%;" src="../assets/Supporters/maggioli.png"
                        alt="maggioli.png">
                </div>
                <div class="Images-Row">
                    <img width="200" style="margin-bottom: 2%;" src="../assets/Supporters/supsi.png" alt="supsi.png">
                    <img width="150" style="margin-bottom: 2%;" src="../assets/Supporters/synelixis.png"
                        alt="synelixis.png">
                    <img width="250" style="margin-bottom: 2%;" src="../assets/Supporters/maastricht.png"
                        alt="maastricht.png">
                </div>

                <div class="Images-Row">
                    <img width="500" src="../assets/Supporters/xr2learn.png" alt="xr2learn.png">
                    <img src="../assets/Supporters/lsgroup.png" alt="lsgroup.png">
                    <img width="200" src="../assets/Supporters/f65.png" alt="f65.png">
                    <img width="500" src="../assets/Supporters/manufacturing.png" alt="manufacturing.png">
                </div>
                <div class="Images-Row">
                    <img width="300" src="../assets/Supporters/cnit.png" alt="cnit.png">
                    <img src="../assets/Supporters/eadtu.jpg" alt="eadtu.jpg">
                    <img width="200" src="../assets/Supporters/hellenic.png" alt="hellenic.png">
                    <img width="200" style="margin-bottom: 2%;" src="../assets/Supporters/maggioli.png"
                        alt="maggioli.png">
                </div>
                <div class="Images-Row">
                    <img width="200" style="margin-bottom: 2%;" src="../assets/Supporters/supsi.png" alt="supsi.png">
                    <img width="150" style="margin-bottom: 2%;" src="../assets/Supporters/synelixis.png"
                        alt="synelixis.png">
                    <img width="250" style="margin-bottom: 2%;" src="../assets/Supporters/maastricht.png"
                        alt="maastricht.png">
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
* {
    color: white;
}

#supporter {
    background-color: rgba(0, 0, 0, 0.281);
}

img {
    overflow: hidden;
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
}

section {
    overflow: hidden;
}

h1 {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 2%;
}

.carousel {
    display: flex;
    animation: scrolling 20s linear infinite;
    will-change: transform;
    width: max-content;
    gap: 1%;
}

.Images-Row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5%;
}

/* Migliora la fluidità e fa il loop continuo */
@keyframes scrolling {
    0% {
        transform: translate3d(0, 0, 0);
    }

    100% {
        transform: translate3d(-50%, 0, 0);
    }
}
</style>
