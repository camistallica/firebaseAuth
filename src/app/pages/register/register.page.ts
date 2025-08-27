import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage {

  email='';
  senha='';
  constructor(private authService: AuthService, private router: Router, private toastCtrl: ToastController, private loadingCtrl: LoadingController) { }

  async cadastrar(){
    const loading = await this.loadingCtrl.create({message: 'Cadastrando...'});
    await loading.present();

      try{
    await this.authService.register(this.email, this.senha);
    await loading.dismiss();
    this.presentToast('Cadastro realizado com sucesso', 'success');
    this.router.navigateByUrl('/login');
  } catch (error: any) {
    await loading.dismiss();
    this.presentToast('Erro ao cadastrar' + error.message , 'danger')
  }
  }

  async presentToast(message: string, color: string){
  const toast = await this.toastCtrl.create({
    message,
    color,
    duration: 2000
  });
  toast.present();
}


}
