<script setup>
import Footer from '../Footer.vue';
import { ref } from 'vue';
import axios from 'axios';
const feedback = ref(true);
const email_status = ref(false);
let formData = {
    name: '',
    surname: '',
    email: '',
    subject: '',
    message: ''
};
const sendMessage = async () => {
    if (!formData.name.length > 0) {
        return;
    }
    try {
        const json = JSON.stringify(formData);
        const response = await axios.post('https://www.xdeman.eu/api.php', json, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        feedback.value = false;
        email_status.value = true;
    } catch (error) {
        feedback.value = false;
        email_status.value = false;
    }
};
</script>

<template>
    <div class="Page-Container">
        <section id="Section-1">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-xl-4 text-center">
                        <h1>Contact our Project Team</h1>
                        <p>Complete the contact form if you want to contact any member of our project team or learn more
                            about x-de-man.</p>
                    </div>
                    <div class="col-xl-4 text-center">
                        <form v-if="feedback" @submit.prevent="sendMessage">
                            <div class="row">
                                <div class="col">
                                    <label for="InputName" class="form-label">Name</label>
                                    <input v-model="formData.name" type="text" class="form-control" id="InputName"
                                        placeholder="ex: Mario" required aria-describedby="nameHelp">
                                    <div id="InputName" class="form-text"></div>
                                </div>
                                <div class="col">
                                    <label for="InputSurname" class="form-label">Surname</label>
                                    <input v-model="formData.surname" type="text" class="form-control" id="InputSurname"
                                        placeholder="Ex: Rossi" required aria-describedby="SurnameHelp">
                                    <div id="InputSurname" class="form-text"></div>
                                </div>
                            </div>

                            <div>
                                <label for="InputEmail" class="form-label">Email</label>
                                <input v-model="formData.email" type="email" class="form-control" id="InputEmail"
                                    placeholder="enter your e-mail" required aria-describedby="emailHelp">
                                <div id="InputEmail" class="form-text"></div>
                            </div>

                            <div>
                                <label for="InputSubject" class="form-label">Subject</label>
                                <input v-model="formData.subject" type="text" class="form-control" id="InputEmail"
                                    placeholder="Write the subject" required aria-describedby="SubjectHelp">
                                <div id="InputSubject" class="form-text"></div>
                            </div>
                            <div>
                                <label for="InputMessage" class="form-label">Message</label>
                                <textarea v-model="formData.message" type="text" class="form-control" id="InputMessage"
                                    placeholder="write the message..." required aria-describedby="MessageHelp"
                                    rows="5"></textarea>
                                <div id="InputMessage" class="form-text"></div>
                            </div>
                            <button type="submit" class="btn mt-2">Submit</button>
                        </form>
                        <div id="email-feedback" v-else class="container">
                            <div v-if="email_status">
                                <img src="../../assets/Status/email-success.png" alt="success.png" width="50%">
                                <h2 id="email-sent">Email sent!</h2>
                            </div>
                            <div v-else>
                                <img src="../../assets/Status/email-fail.png" alt="success.png" width="50%">
                                <h2 id="email-not-sent">Error!</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <Footer></Footer>
    </div>
</template>

<style scoped>
* {
    color: white;
}

#email-sent {
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
    color: rgb(0, 255, 34);
    margin-top: 20px;
}

#email-not-sent {
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
    color: rgb(255, 0, 0);
    margin-top: 20px;
}

.btn {
    background-color: rgba(255, 0, 0, 0.781);
    backdrop-filter: blur(100px);
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
    color: rgb(255, 255, 255);
    margin-bottom: 5%;
}

input {
    font-size: 13.5pt;
    text-align: center;
    color: black;
}

h1 {
    margin-top: 10%;
}

textarea {
    font-size: 13.5pt;
    color: black;
    resize: none;
}

.container {
    max-width: 80%;
    max-height: 90%;
}

#Section-1 {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 2rem 0;
}

#Section-1 h1 {
    font-size: 40pt;
    color: rgb(0, 193, 218);
    font-weight: normal;
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
    animation: pulse 2s infinite;
}

p {
    color: white;
}

@keyframes pulse {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.1);
    }

    100% {
        transform: scale(1);
    }
}

@media only screen and (max-width: 850px) {
    #Section-1 h1 {
        font-size: 25pt;
    }

    #Section-1 p {
        font-size: 12pt;
    }

    form input,
    form label,
    form textarea,
    form button {
        font-size: 12pt;
    }
}
</style>