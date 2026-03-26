import React from 'react'
import { useState } from 'react'

const Navbar = () => {

  const [nav, setNav] = useState("About")
  const navItems = ["About", "Projects", "Skills", "Contacts"]

  return (
    <div className = "w-screen h-[150px] flex justify-center items-center gap-[160px] border-b border-black/20">
      <div className = "w-[230px] h-[60px] flex justify-center items-center gap-[100px] font-josefin">
        <span className = "font-black text-[30px]">Priyank Gupta</span>
      </div>
      <div className = "w-[515px] h-[60px] border-[2px] flex items-center justify-center gap-[20px] rounded-[30px] text-[#111111] font-josefin mr-[80px] font-semibold">
        {navItems.map((item) => (
        nav == item
        ?
          <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px] bg-[black] text-[#FAF7F0]"  
          onMouseEnter={() => {setNav(item)}} 
          onMouseLeave={() => {setNav("About")}}>
          {item}
          </div>
        :
          <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px]"  
          onMouseEnter = {() => {setNav(item)}} 
          onMouseLeave = {() => {setNav("About")}}>
          {item}
          </div>
        ))}
        {/* {nav == "projects"
        ?
        <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px] bg-[black] text-[#FAF7F0]" onMouseEnter={() => {setNav("projects")}} onMouseLeave={() => {setNav("about")}}>
          Projects
        </div>
        :
        <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px] " onMouseEnter={() => {setNav("projects")}} onMouseLeave={() => {setNav("about")}}>
          Projects
        </div>
        }
        {nav == "skills"
        ?
        <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px] bg-[black] text-[#FAF7F0]" onMouseEnter={() => {setNav("skills")}} onMouseLeave={() => {setNav("about")}}>
          Skills
        </div>
        :
        <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px]" onMouseEnter={() => {setNav("skills")}} onMouseLeave={() => {setNav("about")}}>
          Skills
        </div>
        }
        {nav == "contact"
        ?
          <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px] bg-[black] text-[#FAF7F0]" onMouseEnter={() => {setNav("contact")}} onMouseLeave={() => {setNav("about")}}>
          Contact
        </div>
        :
        <div className = "w-[110px] h-[48px] rounded-[24px] flex justify-center items-center text-[20px] pt-[6px]" onMouseEnter={() => {setNav("contact")}} onMouseLeave={() => {setNav("about")}}>
          Contact
        </div>
        }
         */}
      </div>
      <button className = "w-[150px] h-[50px] border flex justify-center items-center gap-[100px] bg-[#111111] text-[#FAF7F0] rounded-[25px] pt-[6px] font-josefin text-[20px] font-semibold">
        Resume
      </button>
    </div>
  )
}

export default Navbar
