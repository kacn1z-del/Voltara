import React from 'react';
import LOGO from '../assets/logo.webp';

export const Brand=({size=24,text=true})=>React.createElement('span',{className:'brand'},
  React.createElement('img',{src:LOGO,alt:'',style:{height:size+'px',width:'auto'}}),
  text&&React.createElement('span',{style:{fontSize:Math.round(size*.72)+'px'}},'Voltara')
);
