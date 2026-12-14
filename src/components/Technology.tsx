import { Icon } from "@iconify/react"
import { Technology as tech } from '../constants/technologies'
import BorderGlow from "./BorderGlow"
import * as motion from "motion/react-client"

export default function Technology({ name, icon }: tech) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
    >
      <BorderGlow
        edgeSensitivity={90}
        glowColor="40 80 80"
        backgroundColor="#0e0e0e"
        borderRadius={5}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={10}
        animated={false}
        colors={['#c084fc', '#f472b6', '#38bdf8']}
      >
        <span className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-inter font-light border-[#5f5f5f]/50 text-text-2/70 transition-colors duration-300">
          <Icon icon={icon} width={"18px"} className="opacity-80" />
          {name}
        </span>
      </BorderGlow>
    </motion.div>
  )
}
