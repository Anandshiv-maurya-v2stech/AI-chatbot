import { Component, NgModule } from '@angular/core';
import { DeepSeekService } from '../deep-seek-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-deep-seek-ui',
  imports: [FormsModule,CommonModule],
  templateUrl: './deep-seek-ui.html',
  styleUrl: './deep-seek-ui.scss'
})
export class DeepSeekUi {
textContent: any;

messages : {model : string , messages : [{role : string , content : string}]} = {model : '' , messages :[{role : "" , content : ""}]};
history : [ { ID : number , Data : {key : string , value : string }}] = [{ ID : 0 , Data : {key : "" , value : "" }}];

chats : {id : number ,role : string,  text : string}[] = [];

id : number  = 0 ;

responseData : any = {};
isActive: boolean = false;

  constructor(private DeepService : DeepSeekService) { 
  

  }

  onClick() {

    this.id++;

    const requestText = this.textContent;
    this.textContent = '';
    this.messages = {
        "model": "deepseek/deepseek-chat-v3.1:free",
        "messages": [
          {
            "role": "user",
            "content": requestText
          }
        ]
      };  

      this.chats.push({id : this.id ,role : "user" ,text : requestText});

      this.textContent = '';

    this.DeepService.getResponse(this.messages).subscribe((res) => {
      this.responseData = res.choices[0].message.content;
      this.isActive = true;
      this.chats.push({id : this.id, role : "DeepSeek-V3", text : this.responseData});
      console.log(this.chats);
    })
  }
}
