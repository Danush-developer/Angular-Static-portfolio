import { Routes } from '@angular/router';
import { Databinding } from './components/databinding/databinding';
import { Signal } from './components/signal/signal';
import { Variables } from './components/variables/variables';
import { Controlflow } from './components/controlflow/controlflow';
import { Navbar } from './portifolio/navbar/navbar';
import { Home } from './portifolio/home/home';
import { Projects } from './portifolio/projects/projects';
import { Skills } from './portifolio/skills/skills';
import { Contact } from './portifolio/contact/contact';

export const routes: Routes = [
    // {
    //   path:'databinding',
    //   component: Databinding 
    // },
    {
        path:'signal',
        component: Signal
     },
     {
         path:'variables',
         component: Variables
     },
    // {
    //     path:'controlflow',
    //     component: Controlflow
    // }
    
    //portifolio routes
    {
        path:'home',
        component:Home
    },
    {
      path:'projects',
      component:Projects
    },
    {
        path:'skills',
        component:Skills
    },
    {
        path:'contact',
        component:Contact
    },
    {
        path: '', 
        redirectTo: 'home', 
        pathMatch: 'full'
    }
];
