"use client"
import React,{useState, useEffect, useRef} from 'react'
import { CldImage } from 'next-cloudinary';

const socialFormat = {
  "Instagram Square (1:1)":{width:1080, height:1080, aspectRatio:"1:1"},
  "Instagram Portrait (4:5)":{width:1080, height:1350, aspectRatio:"4:5"},
  "Twitter Post (16:9)":{width:1024, height:512, aspectRatio:"16:9"},
  "Twitter Header (3:1)":{width:1500, height:500, aspectRatio:"3:1"},
  "Facebook Post (1.91:1)":{width:1200, height:628, aspectRatio:"1.91:1"},
  "Facebook Cover (16:9)":{width:820, height:312, aspectRatio:"16:9"},
  "LinkedIn Post (1.91:1)":{width:1200, height:628, aspectRatio:"1.91:1"},
  "LinkedIn Banner (4:1)":{width:1584, height:396, aspectRatio:"4:1"},
  }

function SocialShare() {
  return (
    <div>SocialShare</div>
  )
}

export default SocialShare