import giftsList from "./giftslist.js";
import { createCards } from './cardscreate.js';
import { burger } from "./burger.js";
import { modal } from "./modal.js";
import { timer } from "./timer.js";
import { slider } from "./slider.js";


createCards(giftsList, 4);

timer();

slider();

burger();

modal();