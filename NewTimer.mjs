import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
const rl = readline.createInterface({ input, output });

let remainingTime;
let paused = false;
let intervalid = null;
let timerFinished;
let conf_quit = false;
let timerActive = false;

function startTimer() {
  if (intervalid) {
    return;
  }

  timerActive = true;

  intervalid = setInterval(() => {

    if (paused) {
      return;
    }

    let min = Math.trunc(remainingTime / 60);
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

    remainingTime--;

    if (hr > 0) {

      if (remMin < 10) {
        remMin = '0' + remMin;
      }

      if (remSec < 10) {
        remSec = '0' + remSec;
      }

      let res = hr + ':' + remMin + ':' + remSec;
      console.log(res)
    }

    if (hr === 0) {
      let res = min + ':' + sec;
      console.log(res);
    }

    if (remainingTime === -1) {

      stopTimer();

      setTimeout(() => {

        console.log("Time's Up!");
        timerFinished();

      }, 1000);

    }

  }, 1000);

};

function stopTimer() {
  clearInterval(intervalid);
  intervalid = null;
  paused = false;
  timerActive = false;
}

process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();

process.stdin.on('data', async(data) => {

  const input = data.toString().trim();

 if (timerActive) {
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
}

  if (conf_quit) {
    
    if (input === 'y') {
        rl.close();
        process.exit(0);
    }

    else if (input === 'n') {
        conf_quit = false;
        console.log('Continuing timer...');
        paused = false;
        startTimer();
    }

    return;
}

  if (input === 'p') {

    if (paused) {
      console.log("The timer is already paused")
    }

    else {
      clearInterval(intervalid);
      paused = true;
      intervalid = null;
      console.log('Timer paused')
    }
  }

  else if (input === 'r') {
    if (!paused) {
      console.log('The timer is already running');
    }

    else {
      paused = false;
      startTimer();
      console.log('Timer resumed')
    }
  }

  else if (input === 'q' && !conf_quit) {
    clearInterval(intervalid);
    intervalid = null;
    conf_quit = true;
    console.log('Are you sure you really want to quit (y/n)? [Press y for yes and n for no]');
    return;
  }

});

timer: while (true) {

  remainingTime = Number(await rl.question('Enter the duration of the timer (in min(s)) [Press p to pause, r to resume and q to quit the timer]: '));
  remainingTime = Math.trunc(remainingTime * 60);

  if (Number.isNaN(remainingTime) || remainingTime < 0) {
    console.log("Inavlid time");
    continue timer;
  }

  else if (remainingTime === 0) {
    console.log("Please enter a positive number greater than 0")
    continue timer;
  }

  let hr = Math.trunc(remainingTime / 3600);
  let remMin = Math.trunc((remainingTime / 60) % 60);
  let remSec = Math.abs((remainingTime % 3600) - 60)

  const wait = () => {
    return new Promise((resolve) => {
      timerFinished = resolve;

      startTimer();
    });
  
  };

  await wait();

  conf: while (true) {

    let userConf = await rl.question('Do you want start a timer again (y/n)? ')

    if (userConf.toLowerCase() === 'y' || userConf.toLowerCase() === 'yes') {
      continue timer;
    }

    else if (userConf.toLowerCase() === 'n' || userConf.toLowerCase() === 'no') {
      rl.close();
      break timer;
    }

    else if (Number(userConf.toLowerCase()) != NaN) {
      console.log('Invalid answer, please answer in y/n')
      continue conf;
    }

    if (userConf.toLowerCase() === 'maybe' || userConf.toLowerCase() === 'idk') {
      console.log('Please be sure')
      continue conf;
    }

  }

}
