<script setup>
import Footer from '../Footer.vue'; 
</script>

<template>
    <div id="Page-Container">
        <section id="Section-1">
            <div class="Question">
                <h2>Why do we need X-DE-MAN?</h2>
                <p>Modern manufacturing systems are facing two challenges:

                    CH1 – global production of waste of electrical and electronic equipment (WEEE) is increasing, with
                    more
                    than 60 million tons generated annually (approx. 14 million tons only in EU), together with consumer
                    electronics demand2. The scarcity of resources has intensified, with shortages of key materials
                    impacting sectors like consumer goods and automotive

                    CH2 – Traditional training often focuses on routine tasks, while Industry 5.0 demands a blend of
                    technical & soft skills to navigate dynamic environment where manufacturing & de-manufacturing are
                    coupled to enable CE models
                </p>
            </div>
            <div class="Question">
                <h2 align="center">Why is X-DE-MAN the solution? </h2>
                <p>X-DE-MAN pioneers the adoption of Extended Reality (XR) technology to train the next generation of
                    industrial operators_5.0 (O5.0) employed in the de-manufacturing sector, unlocking the potential for
                    circular economy (CE) and demonstrating the technology capabilities within the consumer electronic
                    industry (home appliances)
                </p>
                <img src="../../assets/Showcase/solution.png" alt="Solution.png">
            </div>
        </section>
        <section id="Section-2">
            <h2>X-DE-MAN Main Objective</h2>
            <p>X-DE-MAN aims to develop an XR-based platform for self-resilient operators’ training in
                de-manufacturing industry. The platform is grounded on the digital disassembly map concept and makes
                use of CAD model to enhance the training success following a specific learning model </p>

            <table class="table table-striped table-dark rounded-sm">
                <tbody>
                    <tr>
                        <td class="table-header">Lean Disassembly for Demanufacturing (LeanDfD) module</td>
                        <td class="table-header">Virtual Disassembly Environment</td>
                    </tr>
                    <tr>
                        <td>Proprietary software tool used to represent the step-by-step sequence to extract key
                            components in complex product.
                            Package leader: UNIPR </td>
                        <td>Competency-based learning (CBL) model enhanced with XR for de-manufacturing simulations,
                            developed by using the potential of INTERACT (Unity plugin)

                            Package leader: MORE </td>
                    </tr>
                </tbody>
            </table>
            <p>To fulfil X-DE-MAN’s main objective, Specific Objectives (SOs) are also targeted</p>
            <img id="specific" src="../../assets/Showcase/specific.png" alt="specific.png">
        </section>

        <section id="Section-3">
            <h2>X-DE-MAN Circular Nature</h2>
            <p>X-DE-MAN is aligned with EU Circular Economy Action Plan, tackling e-waste challenges and resource
                scarcity. It promotes circularity and extends product lifecycles by training O5.0 in recovery, reuse,
                repair, and remanufacturing. De-manufacturing knowledge will be reinjected into the design phase,
                advancing design for disassembly and enabling circular innovations</p>
            <img id="circular" src="../../assets/Showcase/circular.png " alt="circular.png">
        </section>
        <Footer></Footer>
    </div>
</template>
<style scoped>
* {
    color: white;
}

h2 {
    margin-top: 1.5%;
    color: rgb(0, 193, 218);
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
}

#specific,
#circular {
    filter: drop-shadow(0 0 0.2rem rgb(0, 0, 0));
}

#circular {
    max-width: 500px;
}

.Question {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 2rem;
}

.Question p {
    text-align: center;
    width: 90%;
    max-width: 800px;
}

.Question img {
    max-width: 35%;
    height: auto;
    margin-top: 1rem;
}

#Section-1 {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 2rem 0;
}

#Section-1 h1 {
    font-size: 40pt;
    color: rgb(0, 0, 0);
    font-weight: normal;
    animation: pulse 2s infinite;
}

#Section-2 {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 2rem 0;
    background-color: rgba(255, 0, 0, 0.26);
    filter: drop-shadow(0 0 0.1rem rgb(0, 0, 0));
}

#Section-2 h1 {
    font-size: 40pt;
    color: rgb(0, 0, 0);
    font-weight: normal;
    animation: pulse 2s infinite;
}

#Section-2 p,
.table,
#Section-3 p {
    margin-left: 5%;
    margin-right: 5%;
    text-align: center;
    max-width: 800px;
}


#Section-3 {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 2rem 0;
    background-color: rgba(85, 1, 1, 0.26);
    filter: drop-shadow(0 0 0.1rem rgb(0, 0, 0));
}

#Section-3 h1 {
    font-size: 40pt;
    color: rgb(0, 0, 0);
    font-weight: normal;
    animation: pulse 2s infinite;
}

.table {
    border-radius: 2rem;
    overflow: hidden;
    filter: drop-shadow(0 0 0.6rem rgb(0, 0, 0));
}

.table-header {
    padding-left: 2%
}

.table tbody tr:nth-child(2) td {
    border: none;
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

@media only screen and (max-width: 900px) {
    #specific {
        max-width: 800px;
    }
}

@media only screen and (max-width: 850px) {
    .Question img {
        max-width: 70%;
    }
}

@media only screen and (max-width: 800px) {
    .table {
        max-width: 750px;
    }
}

@media only screen and (max-width: 750px) {
    .table {
        max-width: 700px;
    }
}

@media only screen and (max-width: 720px) {
    #specific {
        max-width: 650px;
    }

    .table {
        max-width: 650px;
    }
}

@media only screen and (max-width: 650px) {
    .table {
        max-width: 600px;
    }
}

@media only screen and (max-width: 600px) {
    #specific {
        max-width: 550px;
    }

    .table {
        max-width: 550px;
    }
}

@media only screen and (max-width: 550px) {
    .table {
        max-width: 490px;
    }
}

@media only screen and (max-width: 490px) {
    #specific {
        max-width: 500px;
    }

    #circular {
        max-width: 350px;
    }

    .table {
        max-width: 450px;
    }
}

@media only screen and (max-width: 450px) {
    .table {
        max-width: 380px;
    }

    #specific {
        max-width: 450px;
    }
}
</style>
