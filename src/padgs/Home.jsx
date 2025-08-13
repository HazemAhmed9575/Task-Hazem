import React from 'react'
import AwardsMarquee from '../compont/HomePadg/AwardsMarquee'
import HeroRotatingGradient from '../compont/HomePadg/HeroRotatingGradient'
import PlaytimeStrip from '../compont/HomePadg/PlaytimeStrip'
import RoomsSlider from '../compont/HomePadg/RoomsSlider'
import EventsSection from '../compont/HomePadg/EventsSection'
import SensesSection from '../compont/HomePadg/SensesSection'
import PressSection from '../compont/HomePadg/PressSection'
import Your from '../compont/HomePadg/Your'
import HeroStayPlay from '../compont/HomePadg/Video'

function Home() {
  return (
    <div>
<HeroStayPlay />
<AwardsMarquee/>
<HeroRotatingGradient/>
<PlaytimeStrip/>
<RoomsSlider/>
<EventsSection/>
<Your/>

<SensesSection/>
<PressSection/>



    </div>
  )
}

export default Home