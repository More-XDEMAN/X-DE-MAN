<script setup>
</script>
<template>
    <!-- Footer -->
    <footer class="text-center text-lg-start text-muted">
        <section>
            <div class="container text-center">
                <!-- Grid row -->
                <div class="row">
                    <!-- Grid column -->
                    <div id="img-ue" class="col-xl-3 mx-auto mt-4">
                        <img src=".././assets/Logos/ue.png" alt="ue.png">
                    </div>

                    <div class="col-xl-3 text-center mx-auto mt-2">
                        <h1>Socials</h1>
                        <div class="container">
                            <div class="link-icon-container">
                                <div>
                                    <a href="https://www.linkedin.com/in/x-de-man-italy-77951b360/" target="_blank"><img
                                            src=".././assets/Media/linkedin.png" alt="linkedin.png"
                                            width="80"></a>
                                </div>
                                <div>
                                    <a href="https://www.instagram.com/xdemanitaly/" target="_blank"><img
                                            src=".././assets/Media/instagram.png" alt="instagram.png" width="80"></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Grid row -->
            </div>
        </section>
        <!-- Section: Links  -->

        <!-- Copyright -->
        <div id="copyright" class="text-center p-4" style="background: none; color: white;">
            © 2025 Copyright:
            <a class="text-reset" href="https://xdeman.eu/">xdeman.eu</a>
        </div>
        <!-- Copyright -->
    </footer>
    <!-- Footer -->
</template>

<style scoped>
* {
    color: white;
}

footer {
    background-color: rgb(38, 38, 38);
}

.link-icon-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

@media only screen and (max-width: 850px) {
    *{
        z-index: 0;
    }
    .link-icon-container img {
        width: 50px;
    }

    #img-ue img {
        width: 150px;
    }

    h1 {
        font-size: 20pt;
    }

}
</style>