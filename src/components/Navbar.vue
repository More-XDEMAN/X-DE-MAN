<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue';

const router = useRouter()
const navbar_button = ref(null);
let navbar_button_css;
let current_path;
let nextPath;

router.beforeEach(() => {
    navbar_button_css = window.getComputedStyle(navbar_button.value);
    current_path = router.currentRoute.value.path;
});
router.afterEach(() => {
    nextPath = router.currentRoute.value.path;
    if (current_path != nextPath && !(navbar_button_css.display == "none")) {
        navbar_button.value.click();
    }
});

function reload() {
    if (router.currentRoute.value.path === "/") { return; }
    window.location.reload();
}
</script>

<!-- <RouterLink to="/about">About</RouterLink> -->
<template>
    <nav class="navbar sticky-top navbar-expand-lg">
        <div class="container-fluid">
            <a class="navbar-brand" @click="reload"> <img id="logo" src="../assets/Logos/X-DE-MAN.png" alt="X-DE-MAN.png" width="100"
                    height="70"></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation"
                ref="navbar_button">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse justify-content-center" id="navbarNavAltMarkup">
                <div class="navbar-nav">
                    <RouterLink class="nav-link" to="/About">About</RouterLink>
                    <RouterLink class="nav-link" to="/Team">Team</RouterLink>
                    <RouterLink class="nav-link" to="/Demonstrators">Demonstrators</RouterLink>
                    <RouterLink class="nav-link" to="/news_events">News&Events</RouterLink>
                    <RouterLink class="nav-link" to="/result_deliverables">Result&Deliverables</RouterLink>
                    <RouterLink class="nav-link" to="/contacts">Contacts</RouterLink>
                </div>
            </div>
        </div>
    </nav>
</template>

<style scoped>
* {
    color: white;
}

nav {
    background-color: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(100px);
}

#logo {
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
    cursor: pointer;
}

.nav-link {
    filter: drop-shadow(0 0 0.1rem rgb(0, 0, 0));
}

.nav-link:hover {
    color: rgb(0, 234, 255);
}

.router-link-active {
    color: rgb(0, 234, 255);
}

.nav-link:focus {
    color: rgb(0, 234, 255);
}

.navbar-toggler {
    background: none;
    border: none;
}

.navbar-toggler-icon {
    background: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 1%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

.navbar-toggler:focus,
.navbar-toggler:active,
.navbar-toggler-icon:focus {
    outline: none;
    box-shadow: none;
}

#navbarNavAltMarkup {
    margin-right: 9%;
}
</style>