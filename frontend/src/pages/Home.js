import { Hero } from "../components/Hero"
import { Features } from "../components/Features"
import { HowItWorks} from "../components/HowItWorks"
import { About} from "../components/About"
import { MissionVision } from "../components/MissionVision"
import { PricingCTA } from "../components/PricingCTA"
import { Testimonials } from "../components/Testimonials"
import { Footer } from "../components/Footer"



export function Home() {

  return `
  ${Hero()}
  ${Features()}
  ${HowItWorks()}
  ${About()}
  ${MissionVision()}
  ${PricingCTA()}
  ${Testimonials()}
  ${Footer()}

  `
}