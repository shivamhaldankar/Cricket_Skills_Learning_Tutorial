document.addEventListener("DOMContentLoaded", () => {
    const startPage = document.getElementById("start-page");
    const startBtn = document.getElementById("start-btn");
    const signinBtn = document.getElementById("signin-redirect-btn");
    const appContent = document.getElementById("app-content");
    const quizTab = document.getElementById("quiz-tab");
    const lessonSection = document.getElementById("lesson-section");
    const quizSection = document.getElementById("quiz-section");
    const container = document.getElementById("lesson-container");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("search");
    const darkToggle = document.getElementById("darkModeToggle");
    const themeLabel = document.getElementById("themeLabel");

    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
        const user = JSON.parse(loggedInUser);
        displayUserProfile(user);
        startPage.style.display = "none";
        appContent.style.display = "block";
    }

    startBtn.addEventListener("click", () => {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (loggedInUser) {
            startPage.style.display = "none";
            appContent.style.display = "block";
        } else {
            startPage.classList.add("fade-out");
            setTimeout(() => {
                startPage.style.display = "none";
                appContent.style.display = "block";
            }, 800);
        }
    });

    if (signinBtn) {
        signinBtn.addEventListener("click", () => {
            window.location.href = "signin.html";
        });
    }
});
function displayUserProfile(user) {
    const profileEmojiBtn = document.getElementById("profileEmojiBtn");
    if (profileEmojiBtn) {
        profileEmojiBtn.style.display = "flex";
    }
    window.currentUser = user;
}
function openProfileModal() {
    const user = window.currentUser;
    if (!user) return;
    const profileModal = document.getElementById("profileModal");
    const modalProfileName = document.getElementById("modalProfileName");
    const modalProfileEmail = document.getElementById("modalProfileEmail");
    const modalProfileDate = document.getElementById("modalProfileDate");
    if (profileModal && modalProfileName && modalProfileEmail) {
        modalProfileName.textContent = user.firstName + " " + user.lastName;
        modalProfileEmail.textContent = user.email;
        modalProfileDate.textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        profileModal.style.display = "flex";
    }
}
function closeProfileModal() {
    const profileModal = document.getElementById("profileModal");
    if (profileModal) {
        profileModal.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const profileModal = document.getElementById("profileModal");
    if (profileModal) {
        profileModal.addEventListener("click", (e) => {
            if (e.target === profileModal) {
                closeProfileModal();
            }
        });
    }
});

function handleLogout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("rememberedEmail");
        closeProfileModal();
        window.location.href = "index.html";
    }
}
const lessons = [
  {
    title: "Get YOUR perfect BATTING GRIP & STANCE TODAY!!!",
    category: "Batting",
    description: "CoachCricXI -🏏Online Cricket Coaching",
    video_url: "https://www.youtube.com/embed/9iAl2g2ZFS8",
    details: `
      <ul>
        <li><strong>Grip:</strong> Hold the bat lightly with V formed by thumb and forefinger pointing down the back of the handle.</li>
        <li><strong>Stance:</strong> Feet shoulder-width, weight slightly on balls of feet, knees soft â€” ready to move both ways.</li>
        <li><strong>Head position:</strong> Keep head still and eyes level; ear over front knee for stable balance.</li>
        <li><strong>Backlift:</strong> Small, controlled backlift aligned with middle stump for better control over line.</li>
        <li><strong>Drills:</strong> Shadow batting focusing on grip â†’ 50 sweeps of the bat without a ball; then soft-feet footwork drills.</li>
        <li><strong>Common mistakes:</strong> Excessive tension in hands, closed stance â€” leads to poor timing.</li>
        <li><strong>Progression:</strong> Move from shadow to throw-downs to front-foot drives in nets.</li>
      </ul>
    `
  },
  {
    title: "FIX this common LEG SIDE MISTAKE - BATTING TIPS and DRILLS",
    category: "Batting",
    description: "CoachCricXI -🏏Online Cricket Coaching",
    video_url: "https://www.youtube.com/embed/BKOmJVyM82I",
    details: `
      <ul>
        <li><strong>Mistake explained:</strong> Overcommitting to the leg side and leaving the off stump exposed.</li>
        <li><strong>Body alignment:</strong> Keep front shoulder slightly closed but eyes and head aligned to the ball.</li>
        <li><strong>Footwork drill:</strong> Place cones for a small back-and-across movement to control leg-side weight transfer.</li>
        <li><strong>Bat path:</strong> Keep bat vertical through the line and avoid rolling wrists too early.</li>
        <li><strong>Practice:</strong> Short-interval nets with directed throws outside off to force off-side play.</li>
        <li><strong>Correction cue:</strong> â€œPlay under the eyesâ€ â€” keeps balance and reduces leg-side poke.</li>
        <li><strong>Video tip:</strong> Slow-motion practice and mirror drills to fix the stance visually.</li>
      </ul>
    `
  },
  {
    title: "INCREASE YOUR POWER when BATTING | Power Hitting Tips & Drills",
    category: "Batting",
    description: "CoachCricXI -🏏 Power Hitting Session",
    video_url: "https://www.youtube.com/embed/VdrXvHtLcJQ",
    details: `
      <ul>
        <li><strong>Core power:</strong> Use hips and core to generate bat speed â€” not only arms.</li>
        <li><strong>Contact point:</strong> Hit slightly under the ball to get loft; timing beats brute force.</li>
        <li><strong>Weight transfer:</strong> Explosive front-foot drive with a controlled front-side collapse.</li>
        <li><strong>Drills:</strong> Medicine-ball rotational throws, tee/hitting off a cone, and short-ball pull hitting.</li>
        <li><strong>Grip adjustment:</strong> Slightly lower top-hand grip on big hits for more leverage (practice first).</li>
        <li><strong>Common error:</strong> Swaying lunges â€” keep a compact base for power and control.</li>
        <li><strong>Progression:</strong> Start with half-power shadow swings, progress to throw-downs, then bowling machine.</li>
      </ul>
    `
  },
  {
    title: "How to play the CUT SHOT PERFECTLY",
    category: "Batting",
    description: "CoachCricXI -🏏 Cut Shot Guide",
    video_url: "https://www.youtube.com/embed/3oQzw0oSgU4",
    details: `
      <ul>
        <li><strong>Ideal ball:</strong> Short and wide outside off stump â€” move onto back foot quickly.</li>
        <li><strong>Back foot mechanics:</strong> Weight onto back foot, back knee slightly bent, head over the ball.</li>
        <li><strong>Bat face:</strong> Slightly closed face; bat horizontal through impact for controlled placement.</li>
        <li><strong>Drills:</strong> Back-foot catch-and-hit drill with throwdowns from wide-of-off line.</li>
        <li><strong>Placement:</strong> Aim square of the wicket; keep wrists strong at contact to avoid top-edge.</li>
        <li><strong>Safety tip:</strong> Avoid lunging â€” if ball is too close, play late or leave.</li>
        <li><strong>Advanced:</strong> Practice cut against varying pace to time late punch cuts under pressure.</li>
      </ul>
    `
  },
  {
    title: "Full FREE HAND SPEED Batting Session",
    category: "Batting",
    description: "CoachCricXI -🏏 Free Hand Speed Drills",
    video_url: "https://www.youtube.com/embed/HRRh5761iw0",
    details: `
      <ul>
        <li><strong>Why hand speed matters:</strong> Faster hands allow use of soft hands and better control to gaps.</li>
        <li><strong>Drills:</strong> Rapid-wrist flicks, hand-speed ball taps, and towel swing acceleration work.</li>
        <li><strong>Reaction training:</strong> Quick catch drills with a partner to improve hand-eye co-ordination.</li>
        <li><strong>Timing focus:</strong> Use a short-pitched throw-down to practice snappy back-foot punches.</li>
        <li><strong>Progress:</strong> Measure reps per minute and gradually increase speed without losing technique.</li>
        <li><strong>Avoid:</strong> Over-tightening grip â€” loose top-hand and firm bottom-hand is the sweet spot.</li>
        <li><strong>Session plan:</strong> 10 min warm-up â†’ 3x 5 min high-speed drills â†’ net session consolidation.</li>
      </ul>
    `
  },
  {
    title: "How to practice batting & IMPROVE - Full Guide",
    category: "Batting",
    description: "CoachCricXI -🏏 Practice Plan",
    video_url: "https://www.youtube.com/embed/-yUPd41eL-M",
    details: `
      <ul>
        <li><strong>Structured session:</strong> Warm-up (15 min) â†’ technique drills (30 min) â†’ match simulation (30 min).</li>
        <li><strong>Key areas:</strong> Footwork, head position, shot selection, and power hitting.</li>
        <li><strong>Progressive overload:</strong> Increase pace, accuracy, and pressure over weeks to build skill.</li>
        <li><strong>Solo drills:</strong> Toss ball against a wall, shadow practice, and cone footwork routines.</li>
        <li><strong>Partner drills:</strong> Throw-downs focusing on lines, and reaction catching for wobbly balls.</li>
        <li><strong>Record & review:</strong> Video your net sessions and review frame-by-frame for corrections.</li>
        <li><strong>Recovery:</strong> Include mobility work and grip-strength exercises to avoid injury.</li>
      </ul>
    `
  },
  {
    title: "Watch the Ball - Tips and Drills",
    category: "Batting",
    description: "CoachCricXI -🏏 Visual Tracking",
    video_url: "https://www.youtube.com/embed/yeImrfgNJoM",
    details: `
      <ul>
        <li><strong>Concept:</strong> Tracking late seam movement and maintaining gaze to last moment.</li>
        <li><strong>Drills:</strong> High-speed tennis ball drills, contrast-coloured balls, and slow-motion observation.</li>
        <li><strong>Eye exercises:</strong> Focus-change drills (near-far focus) to improve reaction.</li>
        <li><strong>Head stability:</strong> Keep head still; use a neck isometric warm-up before batting.</li>
        <li><strong>Timing tip:</strong> Delay bat swing fractionally to allow late observation of movement.</li>
        <li><strong>Application:</strong> Use visual drills before nets to prime the brain for tracking real pace.</li>
        <li><strong>Common mistakes:</strong> Early look-away and pre-committed foot movement.</li>
      </ul>
    `
  },
  {
    title: "Time the Ball - Batting Timing Drills",
    category: "Batting",
    description: "CoachCricXI -🏏 Timing Sessions",
    video_url: "https://www.youtube.com/embed/y6fVgUSkKa8",
    details: `
      <ul>
        <li><strong>Timing basics:</strong> Foot rhythm and hip rotation synchronize with bat swing for crisp timing.</li>
        <li><strong>Drills:</strong> Drop-and-hit, variable-speed throw-downs, and half-bat drills to refine sweet spot.</li>
        <li><strong>Soft hands:</strong> Learn to cushion the ball on full-length deliveries for better placement.</li>
        <li><strong>Measure:</strong> Use a simple stopwatch to record long-interval net reps and track improvement.</li>
        <li><strong>Progression:</strong> Increase speed then add lateral movement and fielding pressure.</li>
        <li><strong>Use cases:</strong> Essential for driving and lofted shots that require precise contact timing.</li>
        <li><strong>Tip:</strong> Practice with a slightly heavier bat to build bat-speed strength (limited reps).</li>
      </ul>
    `
  },
  {
    title: "Batting Fast - Session Plan",
    category: "Batting",
    description: "CoachCricXI -🏏 Speed Sessions",
    video_url: "https://www.youtube.com/embed/yBSWpXmoGrs",
    details: `
      <ul>
        <li><strong>Goal:</strong> Improve reaction to quicker deliveries and play with confidence.</li>
        <li><strong>Warm-up:</strong> Dynamic leg drills and short sprints to prepare for explosive back-foot play.</li>
        <li><strong>Drills:</strong> Short-pitch throw-downs, tight-off line practice to develop compact stroke play.</li>
        <li><strong>Footwork:</strong> Faster small-steps and ready position to move laterally quickly.</li>
        <li><strong>Defensive to attack:</strong> Train transitions: defend a short ball then hit the next ball aggressively.</li>
        <li><strong>Recovery:</strong> Emphasis on wrist relaxation after big shots to avoid strain.</li>
        <li><strong>Session structure:</strong> 5 x 5-min high-intensity blocks with rest in between.</li>
      </ul>
    `
  },
  {
    title: "Perfect Flick Shot - Batting Drill",
    category: "Batting",
    description: "CoachCricXI -🏏 Flick Shot Mechanics",
    video_url: "https://www.youtube.com/embed/-7BWHl0l0Og?si=Ic7f6vLq89E43nGe,",
    details: `
      <ul>
        <li><strong>Shot purpose:</strong> Play flicks with soft hands to rotate strike on leg-side deliveries.</li>
        <li><strong>Body position:</strong> Open chest but stable base; roll wrists at contact to find gaps.</li>
        <li><strong>Bat angle:</strong> Slightly open face to scoop the ball down to fine leg or midwicket.</li>
        <li><strong>Drills:</strong> Low-trajectory throw-downs and pick-up-and-flick reps with cones as targets.</li>
        <li><strong>Safety:</strong> Always watch the ball to avoid top-edge; protect with pad when practicing short balls.</li>
        <li><strong>Progress:</strong> Begin with slow throws then increase pace and variation.</li>
        <li><strong>Coaching tip:</strong> Use video feedback to correct wrist roll timing and contact point.</li>
      </ul>
    `
  },
  {
    title: "Top 10 bowling drills for ALL BOWLERS!!!",
    category: "Bowling",
    description: "CoachCricXI -🏏 All-round Bowling Drills",
    video_url: "https://www.youtube.com/embed/QAnshkJzT8o",
    details: `
      <ul>
        <li><strong>Drill variety:</strong> Accuracy, rhythm, wrist work, seam position, and run-up efficiency.</li>
        <li><strong>Consistency drill:</strong> Target cones on pitch to build consistent hit areas.</li>
        <li><strong>Power to precision:</strong> Run-up control then explosive delivery for both pace and accuracy.</li>
        <li><strong>Wrist & seam:</strong> Wrist-rotation exercises for swing and seam alignment practice.</li>
        <li><strong>Field practice:</strong> Combine bowling sets with fielding drills to simulate match fatigue.</li>
        <li><strong>Progression:</strong> Short-to-long run-ups, then add variations: slower ball, bouncer, off-cutter.</li>
        <li><strong>Feedback:</strong> Use video to check elbow position and follow-through balance.</li>
      </ul>
    `
  },
  {
    title: "Learn to bowl ANY VARIATION | Bowling Drills",
    category: "Bowling",
    description: "CoachCricXI -🏏 Variation Skills",
    video_url: "https://www.youtube.com/embed/CJNjCuJUVNM",
    details: `
      <ul>
        <li><strong>Variations covered:</strong> Off-cutter, leg-cutter, slower ball, bouncer, arm-ball.</li>
        <li><strong>Grip changes:</strong> Small, precise grip adjustments create big movement differences.</li>
        <li><strong>Release point:</strong> Train to maintain the same release action while changing release finger pressure.</li>
        <li><strong>Deception drills:</strong> Use disguises (same run-up but different release) to fool batters.</li>
        <li><strong>Game simulation:</strong> Bowl sets where every 3rd ball is a variation to test batterâ€™s reading.</li>
        <li><strong>Safety:</strong> Gradual load increase to avoid shoulder/elbow strain when practicing variations.</li>
        <li><strong>Coach tip:</strong> Focus on subtle wrist/finger changes, not brute force.</li>
      </ul>
    `
  },
  {
    title: "Leg Spin Bowling Drill Set | Improve in 1 SESSION!",
    category: "Bowling",
    description: "CoachCricXI -🏏 Leg Spin Drills",
    video_url: "https://www.youtube.com/embed/FTesOcMhNTs?si=EOZO-O67i8i5yMkK",
    details: `
      <ul>
        <li><strong>Grip & wrist:</strong> Strong wrist snap and wrist position are key; practice slowly first.</li>
        <li><strong>Topspin vs drift:</strong> Learn finger roll for topspin and wrist flick for drift.</li>
        <li><strong>Consistency drill:</strong> Bowl at marked areas on the pitch to repeat the ideal landing zone.</li>
        <li><strong>Variation:</strong> Practice googly with identical action to leg-break to deceive batters.</li>
        <li><strong>Field setup:</strong> Use catching ring drills to simulate edges and close-in catching pressure.</li>
        <li><strong>Progression:</strong> Begin with shorter sessions focused on shape, then increase length and pace.</li>
        <li><strong>Video feedback:</strong> Review wrist angle and rotation frame-by-frame to correct release.</li>
      </ul>
    `
  },
  {
    title: "How to bowl an Inswinger â€“ Fast Bowling Drills",
    category: "Bowling",
    description: "CoachCricXI -🏏 Swing Bowling",
    video_url: "https://www.youtube.com/embed/dxWk8CXNDvY?si=aJ7j6T1-P0nYeOC6",
    details: `
      <ul>
        <li><strong>Seam position:</strong> Keep seam upright and angled slightly towards slips for inswing.</li>
        <li><strong>Release:</strong> Pronate slightly at release to promote inward movement.</li>
        <li><strong>Run-up:</strong> Smooth and rhythmic run-up to maintain control of seam and wrist.</li>
        <li><strong>Targeting:</strong> Aim just outside off stump early in the innings for swing-induced LBW or bowled.</li>
        <li><strong>Drills:</strong> Practice with a swinging ball simulator (seam visible) and bowl to a target zone.</li>
        <li><strong>Weather tip:</strong> Swing works better with new ball and humid conditionsâ€”practice both states.</li>
        <li><strong>Safety:</strong> Keep shoulder mobility work in routine to avoid overuse injuries.</li>
      </ul>
    `
  },
  {
    title: "How to bowl Out Swing â€“ Fast Bowling Drills",
    category: "Bowling",
    description: "CoachCricXI -🏏 Outswing Mechanics",
    video_url: "https://www.youtube-nocookie.com/embed/thh9JenH6zw?si=rtM9IcaCs2_-aOyC",
    details: `
      <ul>
        <li><strong>Seam and wrist:</strong> Keep seam angled towards slips and wrist behind seam to create outswing.</li>
        <li><strong>Release point:</strong> Slight supination at release gives the outswing shape.</li>
        <li><strong>Line planning:</strong> Set up outswingers outside off stump to induce edges to slip/gully.</li>
        <li><strong>Drills:</strong> Use a seam-visible ball and bowl to wide-of-off targets with consistent seam.</li>
        <li><strong>Variation:</strong> Mix in slower outswingers to break rhythm and induce false shots.</li>
        <li><strong>Pitch reading:</strong> Practice on different pitches to understand seam interaction off the deck.</li>
        <li><strong>Strength:</strong> Build shoulder and core strength to maintain consistency over long spells.</li>
      </ul>
    `
  },
  {
    title: "Fast Bowling Drill Set | Improve in 1 SESSION",
    category: "Bowling",
    description: "CoachCricXI -🏏 Fast Bowling Session",
    video_url: "https://www.youtube-nocookie.com/embed/TQRA8vXyShw?si=pDBN4r6XMv9TS3Qi",
    details: `
      <ul>
        <li><strong>Session layout:</strong> Warm-up, rhythm runs, target work, variation practice, and defensive sets.</li>
        <li><strong>Accuracy drills:</strong> Bowl repeatedly to a small target; reduce target size as accuracy improves.</li>
        <li><strong>Speed control:</strong> Practice hitting areas at controlled speeds, then spike for hitting yorkers/bouncers.</li>
        <li><strong>Endurance:</strong> Alternate between 4-over intensity blocks and recovery sets to build stamina.</li>
        <li><strong>Technical checks:</strong> Monitor elbow position, shoulder alignment, and follow-through in video reviews.</li>
        <li><strong>In-game simulation:</strong> Add batsman or fielding pressure to simulate wicket-hunt scenarios.</li>
        <li><strong>Injury prevention:</strong> Include mobility and rotator cuff prehab in cool-downs.</li>
      </ul>
    `
  },
  {
    title: "Secret to Timing & Power when Batting",
    category: "Batting",
    description: "CoachCricXI -🏏 Timing & Power",
    video_url: "https://www.youtube.com/embed/NLQB1l2SX7Y?si=zATEZ0cXwJQ03IcV",
    details: `
      <ul>
        <li><strong>Linking timing & power:</strong> Good timing produces the majority of hitting power â€” coordinate hips and shoulders.</li>
        <li><strong>Strength drills:</strong> Short-burst plyometric medicine ball throws for rotational power.</li>
        <li><strong>Contact point:</strong> Slightly early for power drives, slightly late for placement â€” experiment in nets.</li>
        <li><strong>Technique:</strong> Keep top elbow high on drives for better leverage.</li>
        <li><strong>Drill combo:</strong> 20 throw-downs for accuracy â†’ 10 power hits focusing on hip snap.</li>
        <li><strong>Mindset:</strong> Pre-game visualization of contact point helps consistency under pressure.</li>
      </ul>
    `
  },
  {
    title: "Anyone can learn the Reverse Sweep - Do THESE DRILLS",
    category: "Batting",
    description: "CoachCricXI -🏏 Reverse Sweep Progression",
    video_url: "https://www.youtube.com/embed/NLQB1l2SX7Y",
    details: `
      <ul>
        <li><strong>When to use:</strong> Effective against spinners; use as a surprise tool with controlled risk.</li>
        <li><strong>Grip change:</strong> Slight top-hand rotation; bottom-hand supports the sweep arc.</li>
        <li><strong>Footwork:</strong> Move across to the pitch of the ball then rotate hips to open the body.</li>
        <li><strong>Balance:</strong> Keep head over the ball to minimize top-edges.</li>
        <li><strong>Drills:</strong> Shadow reverse sweep, then slow throw-downs, then practice with a live spinner.</li>
        <li><strong>Field placement:</strong> Recognize field settings that make the shot high-value (e.g., no short fine leg).</li>
        <li><strong>Risk control:</strong> Use selectively; know the bowlerâ€™s variations before attempting in match play.</li>
      </ul>
    `
  },
  {
    title: "Death Bowling Tactics â€“ Yorkers & Slow Balls",
    category: "Bowling",
    description: "Control runs in the final overs.",
    video_url: "https://www.youtube-nocookie.com/embed/HlDVCiU2JWE?si=wly1W07We9jol8S2",
    details: `
      <ul>
        <li>Master yorker accuracy through target practice.</li>
        <li>Use slower balls and cutters strategically.</li>
        <li>Analyze batsmen patterns to plan deliveries.</li>
      </ul>
    `
  },
  {
    title: "Bowling Fitness & Shoulder Strength Routine",
    category: "Bowling",
    description: "Exercises to prevent injuries and improve pace.",
    video_url: "https://www.youtube-nocookie.com/embed/nkxyW2nwLqA?si=VbneIH2uyfEZwueF",
    details: `
      <ul>
        <li>Warm-up and cooldown drills.</li>
        <li>Bowling-specific shoulder and core exercises.</li>
        <li>Flexibility drills to increase arm rotation speed.</li>
      </ul>
    `
  },
 {
    title: "Catching High Balls with Confidence",
    category: "Fielding",
    description: "Learn safe and effective catching techniques.",
    video_url: "https://www.youtube-nocookie.com/embed/0MEobeVQHd8?si=WsAxOp4R3Gm6GKJJ",
    details: `
      <ul>
        <li>Track the ball under sunlight or floodlights.</li>
        <li>Position hands correctly to absorb impact.</li>
        <li>Practice high-catch drills with soft hands.</li>
      </ul>
    `
  },
  {
    title: "Ground Fielding Techniques & Quick Pickups",
    category: "Fielding",
    description: "Stop runs with proper body alignment.",
    video_url: "https://www.youtube-nocookie.com/embed/W-gWBYaJ8Yc?si=Gwis6S1iDyNlwcb6",
    details: `
      <ul>
        <li>Keep low body position and soft hands.</li>
        <li>Use long barrier for safety and accuracy.</li>
        <li>Drills to reduce fumbles and improve speed.</li>
      </ul>
    `
  },
  {
    title: "Direct Hit Throwing Drill",
    category: "Fielding",
    description: "Practice accurate throws to the stumps.",
    video_url: "https://www.youtube-nocookie.com/embed/GJ27Zrn1yLs?si=Ah3NP6JRtYxzNNIA",
    details: `
      <ul>
        <li>Focus on quick pickup and target visualization.</li>
        <li>Use wrist flick and body momentum for power.</li>
        <li>Short vs long-distance throw techniques.</li>
      </ul>
    `
  },
  {
    title: "Slip Catching Reflex Training",
    category: "Fielding",
    description: "Enhance reaction speed and coordination.",
    video_url: "https://www.youtube-nocookie.com/embed/zWXzfXiIK6Q?si=idNBotprGandwPco",
    details: `
      <ul>
        <li>Positioning and hand angle for edge catches.</li>
        <li>Partner reflex drills with tennis balls.</li>
        <li>Use soft hands and track ball closely.</li>
      </ul>
    `
  },
  {
    title: "Boundary Fielding & Dive Technique",
    category: "Fielding",
    description: "Save boundaries safely and efficiently.",
    video_url: "https://www.youtube-nocookie.com/embed/zKo2vy4cjdo?si=V9FKv3EP4c1WquSD",
    details: `
      <ul>
        <li>Learn safe diving technique to avoid injury.</li>
        <li>Body coordination for quick recovery throws.</li>
        <li>Timing and judgment for boundary catches.</li>
      </ul>
    `
  },
  {
    title: "Wicketkeeper Footwork & Glove Control",
    category: "Fielding",
    description: "Essential drills for wicketkeepers.",
    video_url: "https://www.youtube-nocookie.com/embed/_pOnIjq0qVo?si=Bv3C_OsiDIinBXih",
    details: `
      <ul>
        <li>Improve glove positioning for different deliveries.</li>
        <li>Side-step footwork behind the stumps.</li>
        <li>Low-catch drills to enhance reflexes.</li>
      </ul>
    `
  },
  {
    title: "Throw Accuracy and Release Speed",
    category: "Fielding",
    description: "Train to throw faster and more accurately.",
    video_url: "https://www.youtube-nocookie.com/embed/6GlrVz09_b0?si=j4oJn7v65wAhN96e",
    details: `
      <ul>
        <li>Practice overarm release with proper shoulder motion.</li>
        <li>Balance your body after throw to prevent injury.</li>
        <li>Improve target focus drills.</li>
      </ul>
    `
  },
  {
    title: "Communication in the Field",
    category: "Fielding",
    description: "Coordinate field movements and avoid confusion.",
    video_url: "https://www.youtube.com/embed/WQ2EdcWm2o8",
    details: `
      <ul>
        <li>Calling for catches clearly and confidently.</li>
        <li>Assigning zones of responsibility.</li>
        <li>Improving teamwork through practice games.</li>
      </ul>
    `
  },
  {
    title: "Cricket Fielding Guide - Part 1: Action position, Split step, Cup and Reverse cup method",
    category: "Fielding",
    description: "Enhance quick movements and reflexes.",
    video_url: "https://www.youtube-nocookie.com/embed/W-gWBYaJ8Yc?si=Gwis6S1iDyNlwcb6",
    details: `
      <ul>
        <li>Foot ladder and cone drills.</li>
        <li>Improve sprint speed and turning efficiency.</li>
        <li>Develop explosive start from stationary positions.</li>
      </ul>
    `
  },
  {
    title: "Cricket Fielding Guide - Part 2: Approach, Long Barrier and Short Barrier",
    category: "Fielding",
    description: "Team coordination for long throws near boundary.",
    video_url: "https://www.youtube-nocookie.com/embed/B4ee2svy5Lk?si=Noi9xd9ceDoOt91-",
    details: `
      <ul>
        <li>Relaying throw quickly without losing accuracy.</li>
        <li>Communication between two boundary fielders.</li>
        <li>Situational drills for run-out chances.</li>
      </ul>
    `
  },
  {
    title: "Cricket Basic Rules",
    category: "Rules",
    description: "Understand how the game is played.",
    video_url: "https://www.youtube.com/embed/yXIJcKpFlV4?si=X2Y-96hICWNbHcB9",
    details: `
      <ul>
        <li>Each team has 11 players, including a captain and a wicketkeeper.</li>
        <li>The batting team aims to score runs, while the bowling team tries to dismiss batters.</li>
        <li>The game is divided into innings: two per side in Tests, one in limited-overs formats.</li>
        <li>The field is circular with a 22-yard pitch at the center.</li>
        <li>The team with the most runs at the end of the match wins.</li>
      </ul>
    `
  },
  {
    title: "Batting & Dismissal Rules",
    category: "Rules",
    description: "Know how a batter can get out.",
    video_url: "https://www.youtube.com/embed/WtNnhPa_hbs?si=UtCIcOfkkEtPug-T",
    details: `
      <ul>
        <li>Common dismissals: Bowled, Caught, Run Out, LBW, and Stumped.</li>
        <li>Other rare dismissals include Hit Wicket, Obstructing the Field, and Handling the Ball.</li>
        <li>A batter is out if their wicket is broken while out of the crease during a run.</li>
        <li>Batters can also retire hurt or be timed out if not ready within 3 minutes.</li>
      </ul>
    `
  },
  {
    title: "Bowling Rules",
    category: "Rules",
    description: "Regulations for legal bowling.",
    video_url: "https://www.youtube.com/embed/Zu4f3CFrZ6I?si=gSyB_DxicSCiX8hY",
    details: `
      <ul>
        <li>A legal delivery must be bowled, not thrown; the arm can straighten no more than 15Â°.</li>
        <li>Overstepping the crease or bowling above waist height on full = No Ball.</li>
        <li>Each over contains six legal deliveries.</li>
        <li>After a No Ball or Wide, an extra ball is added to the over.</li>
        <li>In limited overs cricket, a bowler cannot bowl consecutive overs from the same end.</li>
      </ul>
    `
  },
  {
    title: "Fielding Rules",
    category: "Rules",
    description: "Understand fair fielding practices.",
    video_url: "https://www.youtube.com/embed/PoeIFac_A0I?si=nhcAQeiEvvkI7211",
    details: `
      <ul>
        <li>No more than two fielders are allowed behind square leg at any time.</li>
        <li>During powerplays, only a certain number of fielders are allowed outside the inner circle.</li>
        <li>Fielders cannot distract or obstruct the batsman intentionally.</li>
        <li>Substitute fielders may field but cannot bowl, bat, or keep wicket.</li>
        <li>Overthrows add to the batting sideâ€™s runs.</li>
      </ul>
    `
  },
  {
    title: "Scoring Rules",
    category: "Rules",
    description: "Learn how runs and extras are counted.",
    video_url: "https://www.youtube.com/embed/AqtpNkMvj5Y?si=IzdVBtex6DBAs6ne",
    details: `
      <ul>
        <li>Runs are scored by running between the wickets or hitting boundaries (4 or 6).</li>
        <li>Four (4) runs for the ball crossing the boundary after touching the ground.</li>
        <li>Six (6) runs for the ball clearing the boundary without touching the ground.</li>
        <li>Extras include No Balls, Wides, Byes, and Leg Byes.</li>
        <li>The total score = Runs by batters + Extras.</li>
      </ul>
    `
  },
  {
    title: "Match Formats",
    category: "Rules",
    description: "Different types of cricket matches.",
    video_url: "https://www.youtube.com/embed/VSU4VGFqsgs?si=Vsh46o5wEAwZb7ed",
    details: `
      <ul>
        <li><b>Test Match:</b> Played over 5 days, 2 innings per side, no overs limit.</li>
        <li><b>ODI (One Day International):</b> 50 overs per side, colored clothing, white ball.</li>
        <li><b>T20 (Twenty20):</b> 20 overs per side, fast-paced format.</li>
        <li><b>The Hundred:</b> 100 balls per side, new format with simple rules.</li>
      </ul>
    `
  },
  {
    title: "Toss & Innings",
    category: "Rules",
    description: "How a match begins and innings are decided.",
    video_url: "https://www.youtube.com/embed/gfFJNEnVI6A?si=n-UDqUtangtryjdF",
    details: `
      <ul>
        <li>The match begins with a coin toss between captains.</li>
        <li>The winner of the toss decides whether to bat or bowl first.</li>
        <li>An innings ends when all batters are out or the overs are completed.</li>
      </ul>
    `
  },
  {
    title: "Umpire & Decision System",
    category: "Rules",
    description: "Learn about umpiring and decision-making.",
    video_url: "https://www.youtube.com/embed/HH71ifS3ohc?si=kNhoy0aBhSoE-wgp",
    details: `
      <ul>
        <li>Two on-field umpires officiate the match, and one third umpire reviews replays.</li>
        <li>Teams can use the DRS (Decision Review System) to challenge on-field calls.</li>
        <li>Umpires monitor fair play, ball condition, and over rates.</li>
        <li>Signals include: Out (raised finger), Four (arm waved), Six (both arms raised), No Ball, and Wide.</li>
      </ul>
    `
  },
  {
    title: "Equipment Rules",
    category: "Rules",
    description: "Know what equipment is used and allowed.",
    video_url: "https://www.youtube.com/embed/518bYsPQq1U?si=OT5HKIcRbJ0n1HEf",
    details: `
      <ul>
        <li>The cricket ball must weigh between 155.9g and 163g for menâ€™s matches.</li>
        <li>The bat should not be more than 38 inches long and 4.25 inches wide.</li>
        <li>Protective gear includes pads, gloves, helmet, and abdominal guard.</li>
        <li>Players must wear team uniforms and proper footwear.</li>
      </ul>
    `
  },
  {
    title: "Spirit & Conduct",
    category: "Rules",
    description: "Respect and fair play in cricket.",
    video_url: "https://www.youtube.com/embed/NRoUHWFAGHQ?",
    details: `
      <ul>
        <li>Players are expected to uphold the â€œSpirit of Cricketâ€ at all times.</li>
        <li>No arguing with umpires or using abusive language.</li>
        <li>Respect opponents and officials, and play within the laws of the game.</li>
        <li>Ball tampering, sledging, and time-wasting are prohibited.</li>
      </ul>
    `
  }

]; 
const container = document.getElementById("lesson-container");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search");

let modal = document.getElementById("videoModal");
let closeModal = document.getElementById("closeModal");
let modalTitle = document.getElementById("modalTitle");
let modalVideo = document.getElementById("modalVideo");
let modalDescription = document.getElementById("modalDescription");
let modalDetails = document.getElementById("modalDetails");
if (!modal) {
  const m = document.createElement("div");
  m.id = "videoModal";
  m.className = "modal";
  m.innerHTML = `
    <div class="modal-content">
      <span id="closeModal">&times;</span>
      <div id="modalTitle"></div>
      <div id="modalVideo"></div>
      <div id="modalDescription"></div>
      <div id="modalDetails"></div>
    </div>
  `;
  document.body.appendChild(m);
  const tmpModal = document.getElementById("videoModal");
  tmpModal.style.display = "none";
  tmpModal.style.justifyContent = "center";
  tmpModal.style.alignItems = "center";
  tmpModal.style.position = "fixed";
  tmpModal.style.left = "0";
  tmpModal.style.top = "0";
  tmpModal.style.width = "100%";
  tmpModal.style.height = "100%";
  tmpModal.style.background = "rgba(0,0,0,0.8)";
  tmpModal.style.zIndex = "1000";
  const inner = tmpModal.querySelector(".modal-content");
  inner.style.background = "#fff";
  inner.style.borderRadius = "10px";
  inner.style.maxWidth = "800px";
  inner.style.width = "90%";
  inner.style.padding = "18px";
  inner.style.position = "relative";
  const elClose = document.getElementById("closeModal");
  elClose.style.cursor = "pointer";
  modal = tmpModal;
  closeModal = elClose;
  modalTitle = document.getElementById("modalTitle");
  modalVideo = document.getElementById("modalVideo");
  modalDescription = document.getElementById("modalDescription");
  modalDetails = document.getElementById("modalDetails");
}
function displayLessons(filter = "All", search = "") {
  container.innerHTML = "";
  const filtered = lessons.filter(lesson =>
  (filter === "All" || lesson.category.toLowerCase() === filter.toLowerCase()) &&
  lesson.title.toLowerCase().includes(search.toLowerCase())
);
  if (filtered.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:30px; color:#fff">No lessons match your search.</p>`;
    return;
  }
 filtered.forEach(lesson => {
  const card = document.createElement("div");
  card.className = "lesson";
  card.innerHTML = `
    <div class="video">
      ${
        lesson.video_url
          ? `<iframe src="${lesson.video_url}" allowfullscreen></iframe>`
          : `<p style="text-align:center; color:#555;">No video available</p>`
      }
    </div>
    <div class="details">
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <span class="tag">${lesson.category}</span>
      <div style="margin-top:10px">
        <button class="info-btn" data-title="${encodeURIComponent(lesson.title)}">More Info</button>
      </div>
    </div>
  `;
  container.appendChild(card);
});

  document.querySelectorAll(".info-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const title = decodeURIComponent(e.currentTarget.dataset.title);
      const lesson = lessons.find(l => l.title === title);
      if (lesson) showModal(lesson);
    });
  });
}
function showModal(lesson) {
  modal.style.display = "flex";
  modalTitle.innerHTML = `<h2 style="margin:0; color:#0d47a1">${lesson.title}</h2>`;
  modalVideo.innerHTML = `<div style="position:relative; padding-bottom:56.25%; height:0;"><iframe src="${lesson.video_url}" style="position:absolute; left:0; top:0; width:100%; height:100%; border:0;" allowfullscreen></iframe></div>`;
  modalDescription.innerHTML = `<p style="color:#333; margin-top:10px">${lesson.description}</p>`;
  modalDetails.innerHTML = lesson.details || "<p>No extra details provided.</p>";
  document.body.style.overflow = "hidden";
}
function closeModalFn() {
  modal.style.display = "none";
  modalVideo.innerHTML = ""; 
  document.body.style.overflow = "";
}
if (closeModal) closeModal.addEventListener("click", closeModalFn);
window.addEventListener("click", (e) => {
  if (e.target === modal) closeModalFn();
});
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayLessons(btn.dataset.category, searchInput.value);
  });
});
searchInput.addEventListener("input", () => {
  const activeBtn = document.querySelector(".filter-btn.active");
  const category = activeBtn ? activeBtn.dataset.category : "All";
  displayLessons(category, searchInput.value);
});
if (!document.querySelector(".filter-btn.active")) {
  const allBtn = document.querySelector('.filter-btn[data-category="All"]');
  if (allBtn) allBtn.classList.add("active");
}
displayLessons();
const quizTab = document.getElementById("quiz-tab");
const lessonSection = document.getElementById("lesson-section");
const quizSection = document.getElementById("quiz-section");

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    quizSection.style.display = "none";
    lessonSection.style.display = "block";
    quizTab.classList.remove("active");
  });
});
const quizData = [
  {
    question: "Who is widely regarded as the 'God of Cricket' for his batting records and influence?",
    options: ["Virat Kohli", "Sachin Tendulkar", "MS Dhoni", "Ricky Ponting"],
    answer: "Sachin Tendulkar",
  },
  {
    question: "How many players make up a playing XI (one team) on the field in a standard cricket match?",
    options: ["9", "10", "11", "12"],
    answer: "11",
  },
  {
    question: "What is the official length of the cricket pitch (distance between the two wickets)?",
    options: ["20.12m (22 yards)", "18.29m (20 yards)", "22.86m (25 yards)", "19.2m (21 yards)"],
    answer: "20.12m (22 yards)",
    category: "Rules",
    difficulty: "Easy"
  },
  {
    question: "What does LBW stand for in cricket laws?",
    options: ["Leg Before Wicket", "Left Behind Wicket", "Long Ball Wide", "Leg Bounce Wicket"],
    answer: "Leg Before Wicket",
    category: "Rules",
    difficulty: "Easy"
  },
  {
    question: "Which delivery commonly spins from leg to off for a right-handed batsman?",
    options: ["Off break", "Leg break", "Doosra", "Googly"],
    answer: "Leg break",
    category: "Bowling",
    difficulty: "Medium"
  },
  {
    question: "How many overs does each team face in a standard One Day International (ODI)?",
    options: ["20", "40", "50", "60"],
    answer: "50",
    category: "Formats",
    difficulty: "Easy"
  },
  {
    question: "Which team won the 2023 ICC Cricket World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia",

    category: "History",
    difficulty: "Medium"
  },
  {
    question: "Which umpire signal indicates a 'Free Hit' is to follow the delivery?",
    options: ["One arm raised and circled", "Both hands crossed above head", "Both arms out horizontally", "One hand placed on chest"],
    answer: "One arm raised and circled",

    category: "Rules",
    difficulty: "Medium"
  },
  {
    question: "In modern ODI rules, what is the usual limit on short-pitched (bouncer) deliveries per over?",
    options: ["1", "2", "3", "Unlimited"],
    answer: "2",

    category: "Rules",
    difficulty: "Medium"
  },
  {
    question: "Which part of the bat offers the best combination of timing and power when striking the ball?",
    options: ["Toe", "Middle (sweet spot)", "Edge", "Handle"],
    answer: "Middle (sweet spot)",

    category: "Batting",
    difficulty: "Easy"
  },
  {
    question: "Who holds the record for the fastest ODI century (as of 2023)?",
    options: ["AB de Villiers", "Chris Gayle", "Shahid Afridi", "Corey Anderson"],
    answer: "AB de Villiers",

    category: "Records",
    difficulty: "Medium"
  },
  {
    question: "What is a 'duck' in cricket scoring terms?",
    options: ["Scoring 0 runs", "Getting out after scoring 1", "A ball that doesn't count", "A wide ball"],
    answer: "Scoring 0 runs",

    category: "Terminology",
    difficulty: "Easy"
  },
  {
    question: "Which color ball is traditionally used in Test cricket?",
    options: ["White", "Pink", "Red", "Yellow"],
    answer: "Red",
    category: "Formats",
    difficulty: "Easy"
  },
  {
    question: "In T20 cricket how many overs can a single bowler bowl maximum?",
    options: ["2 overs", "3 overs", "4 overs", "5 overs"],
    answer: "4 overs",

    category: "Formats",
    difficulty: "Easy"
  },
  {
    question: "When was the first Men's Cricket World Cup held?",
    options: ["1970", "1975", "1983", "1987"],
    answer: "1975",

    category: "History",
    difficulty: "Easy"
  },
  {
    question: "Who captained India to the 2011 ICC Cricket World Cup triumph?",
    options: ["Sourav Ganguly", "Virat Kohli", "MS Dhoni", "Kapil Dev"],
    answer: "MS Dhoni",
  },
  {
    question: "Which dismissal can occur without the bowler touching the ball at the moment of dismissal?",
    options: ["Bowled", "Caught", "Run out", "LBW"],
    answer: "Run out",

    category: "Rules",
    difficulty: "Medium"
  },
  {
    question: "What is the cricketing term for a batsman scoring 100 runs in a single innings?",
    options: ["Century", "Half-century", "Ton", "Both A and C"],
    answer: "Both A and C",

    category: "Terminology",
    difficulty: "Easy"
  },
  {
    question: "Which fielding position stands close behind the batsman on the off side to take edges?",
    options: ["Slip", "Gully", "Silly Mid-on", "Fine Leg"],
    answer: "Slip",

    category: "Fielding",
    difficulty: "Medium"
  }
];
let quizQueue = [];
let currentQ = 0;
let score = 0;
let quizInitialized = false;
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
setTimeout(() => {
  const quizEl = document.getElementById("quiz");
  const nextBtn = document.getElementById("next-btn");
  const quizTabElement = document.getElementById("quiz-tab");
  if (!quizEl || !nextBtn || !quizTabElement) {
    console.error("Quiz elements not found");
    return;
  }
  function startQuiz() {
    shuffleArray(quizData);
    quizQueue = quizData.slice();
    currentQ = 0; score = 0; quizInitialized = true;
    nextBtn.style.display = 'inline-block'; nextBtn.disabled = true;
    loadQuestion();
  }
  function loadQuestion() {
    const q = quizQueue[currentQ];
    quizEl.innerHTML = `
      <h2 style="color: #11998e; margin-bottom: 12px;">Question ${currentQ + 1} of ${quizQueue.length}</h2>
      <h3 style="margin-bottom: 16px; color: #333;">${q.question}</h3>
      <div id="options-container" style="display:flex; flex-direction:column; gap:8px;"></div>
    `;
    const optionsContainer = document.getElementById('options-container');
    q.options.forEach(opt => {
      const btn = document.createElement('button'); btn.className = 'option'; btn.textContent = opt;
      btn.style.padding = '10px 12px'; btn.style.border = '1px solid #ddd'; btn.style.borderRadius = '8px'; btn.style.cursor = 'pointer';
      btn.addEventListener('click', () => handleOptionClick(opt, q.answer, btn));
      optionsContainer.appendChild(btn);
    });
    nextBtn.disabled = true;
    nextBtn.style.display = 'inline-block';
  }
  function handleOptionClick(selectedOption, correctAnswer, clickedBtn) {
    const allButtons = document.querySelectorAll('.option');
    allButtons.forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
      clickedBtn.style.background = 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)'; clickedBtn.style.color = '#fff';
      score++;
    } else {
      clickedBtn.style.background = 'linear-gradient(135deg, #ff5252 0%, #ff1744 100%)'; clickedBtn.style.color = '#fff';
      allButtons.forEach(btn => {
        if (btn.textContent === correctAnswer) {
          btn.style.background = 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)'; btn.style.color = '#fff';
        }
      });
    }
    nextBtn.disabled = false;
  }
  function showCompletion() {
    const percentage = Math.round((score / quizQueue.length) * 100);
    let message = '';
    if (percentage >= 80) message = "🎉 Excellent! You're a cricket master!";
    else if (percentage >= 60) message = "🎉 Good job! Keep learning!";
    else if (percentage >= 40) message = "🎉Nice effort! Practice more!";
    else message = "☹️ Oops! Keep practicing to improve!";
    quizEl.innerHTML = `
      <div style="text-align:center;">
        <h2 style="font-size:2.2em; color:#11998e; margin-bottom:12px;">ðŸŽ‰ Quiz Completed!</h2>
        <div style="background:linear-gradient(135deg,#11998e 0%,#1dd1a1 100%); color:#fff; padding:20px; border-radius:12px; margin-bottom:12px;">
          <h3 style="margin:0;">Your Score</h3>
          <p style="font-size:2em; margin:8px 0; font-weight:700;">${score}/${quizQueue.length}</p>
          <p style="margin:0;">${percentage}%</p>
        </div>
        <p style="margin:10px 0; color:#333;">${message}</p>
        <div style="display:flex; gap:8px; justify-content:center; margin-top:14px;">
          <button id="restartQuizBtn" style="background:linear-gradient(135deg,#11998e 0%,#1dd1a1 100%); color:#fff; border:none; padding:10px 16px; border-radius:8px;">Restart Quiz</button>
        </div>
      </div>
    `;
    nextBtn.style.display = 'none';
    document.getElementById('restartQuizBtn').addEventListener('click', () => {
      currentQ = 0; score = 0; nextBtn.style.display = 'inline-block'; nextBtn.disabled = true; loadQuestion();
    });
  }
  nextBtn.addEventListener('click', () => {
    currentQ++;
    if (currentQ < quizQueue.length) {
      loadQuestion();
    } else {
      showCompletion();
    }
  });
  quizTab.addEventListener('click', () => {
    lessonSection.style.display = 'none';
    quizSection.style.display = 'block';
    quizTab.classList.add('active');
    document.querySelectorAll('.filter-btn').forEach(b => { if (b !== quizTab) b.classList.remove('active'); });
    if (!quizInitialized) {
      startQuiz();
    }
  });
}, 500);