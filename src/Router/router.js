import { createMemoryHistory, createRouter } from 'vue-router'

import Home from '@/components/Pages/Home.vue'
import About from '@/components/Pages/About.vue'
import Team from '@/components/Pages/Team.vue'
import Demonstrators from '@/components/Pages/Demonstrators.vue'
import News_Events from '@/components/Pages/News_Events.vue'
import Result_Deliverables from '@/components/Pages/Result_Deliverables.vue'
import Contacts from '@/components/Pages/Contacts.vue'
const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/Contacts', component: Contacts },
    { path: '/Team', component: Team },
    { path: '/Demonstrators', component: Demonstrators },
    { path: '/News_Events', component: News_Events },
    { path: '/Result_Deliverables', component: Result_Deliverables },
]

const router = createRouter({
    history: createMemoryHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    },
})

export default router