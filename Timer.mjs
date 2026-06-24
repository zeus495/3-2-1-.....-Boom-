import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

timer : while (true) {

  let remainingTime = Number(await rl.question('Enter the duration of the timer (in min(s)) [1 min = 60 sec, 1 hr = 60 mins]: '));
  remainingTime = Math.trunc(remainingTime*60);
  
  if (Number.isNaN(remainingTime) || remainingTime < 0) {
    console.log("Inavlid time");
    continue timer;
  }

  else if (remainingTime === 0) {
    console.log("Please enter a positive number greater than 0");
    continue timer;
  }
  
  let hr = Math.trunc(remainingTime / 3600);
  let remMin = Math.trunc((remainingTime / 60) % 60);
  let remSec = Math.abs((remainingTime % 3600) - 60);

  const wait = () => {
      return new Promise ((resolve) => {
        const i = setInterval(() => {
          let min = Math.trunc(remainingTime/60);
          let sec = remainingTime % 60;
          
          let hr = Math.trunc(remainingTime / 3600);
          let remMin = Math.trunc((remainingTime / 60) % 60);
          let remSec = Math.trunc(remainingTime % 60);

        if (sec < 10) {
        sec = '0' + sec;
       }

        if (min < 10) {
        min = '0' + min;
       }

        remainingTime --;
       
       if (hr > 0) {
        
        if (remMin < 10) {
          remMin = '0' + remMin;
        }

        if (remSec < 10) {
        remSec = '0' + remSec;
        }
         
        let res = hr + ':' + remMin + ':' + remSec;
         console.log(res);
       }
       
       if (hr === 0) {
         let res = min + ':' + sec;
         console.log(res);
       }
      
       if (remainingTime === -1) {
    
        clearInterval(i);
    
        setTimeout(() => {
        
          console.log("Time's Up!");
          resolve();
    
      }, 1000); 
  
       }

    }, 1000);

  });
  
}

  await wait();

conf : while(true) {
  let userConf = await rl.question('Do you want start a timer again (y/n)? ');

  if (userConf.toLowerCase() === 'y' || userConf.toLowerCase() === 'yes') {
    continue timer;
  } 

  else if (userConf.toLowerCase() === 'n' || userConf.toLowerCase() === 'no') {
    rl.close();
    break timer ;
  }

   else if (userConf.toLowerCase() === 'maybe' || userConf.toLowerCase() === 'idk' ) {
    console.log('Please be sure');
    continue conf;
   }

  else if (Number(userConf.toLowerCase()) != NaN) {
    console.log('Invalid answer, please answer correctly');
    continue conf;
  }

 }

}

