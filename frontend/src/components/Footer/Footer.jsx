import { FaBehance } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaDribbble } from "react-icons/fa";

import MarqueeText from '../Marquee/MarqueeText';

const Footer = () => {
    return (
        <section className='w-screen h-dvh px-6 mt-10'>
            <p className='text-[.7rem] text-[#eae5dd] choose-subtitle mt-10'>Interessado em uma aventura incrível?<br />Reserve uma de nossas Capsules<span>®</span></p>
            <div>
                <MarqueeText />
            </div>

            <div className='flex justify-between items-center text-2xl mt-14'>
                <h3 className='text-[#b1a696]'>Este site é apenas um conceito<br />
                    feito por—João Rabelo para mostrar<br />
                    minhas habilidades.<br /><br />
                    Se você gostaria de contratar um projeto<br />
                    de site parecido—<a href="mailto:jrabeloneto2@gmail.com" className='text-[#f4efe7] hover:text-[#c4c1b9] underline'> fale comigo.</a>
                </h3>

                <div className='flex flex-col justify-center items-end'>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Boas-vindas</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Introdução</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Casas</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Por que Capsules®</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Atividades</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Depoimentos</a>
                </div>
            </div>

            <div className="w-full flex justify-between items-center mt-20">
                <div className="flex justify-center items-center gap-1">
                    <div className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaBehance className="text-xl" /></div>
                    <div className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaInstagram className="text-xl" /></div>
                    <div className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><CiLinkedin className="text-xl" /></div>
                    <div className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaDribbble className="text-xl" /></div>
                </div>

                <div>
                    <p className="text-[0.8rem] text-[#b1a696] text-right">
                        Conheça as Capsules®—casas modernas e<br />
                        aconchegantes no deserto da Califórnia.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Footer;