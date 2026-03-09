import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigatingcomponents/welcome/welcome.component';
import { AchievementsComponent } from './navigatingcomponents/achievements/achievements.component';
import { ProjectsComponent } from './navigatingcomponents/projects/projects.component';
import { AboutComponent } from './navigatingcomponents/about/about.component';

const routes: Routes = [
  {path: "",component: WelcomeComponent},
  {path:"about",component:AboutComponent},
  {path:"projects",component:ProjectsComponent},
  {path:"achievements",component:AchievementsComponent},
  {path:"**",component:WelcomeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
