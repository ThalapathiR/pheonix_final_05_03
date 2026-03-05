import ptImg from "@/assets/workouts/personal-training.png";
import weightImg from "@/assets/workouts/weight-training.png";
import crossfitImg from "@/assets/workouts/crossfit.png";
import yogaImg from "@/assets/workouts/yoga-mobility.png";
import zumbaImg from "@/assets/workouts/zumba.png";
import boxingImg from "@/assets/workouts/boxing-mma.png";
import transformationImg from "@/assets/workouts/body-transformation.png";
import hiitImg from "@/assets/workouts/hiit.png";
import functionalImg from "@/assets/workouts/functional-training.png";
import strengthImg from "@/assets/workouts/strength-conditioning.png";
import groupImg from "@/assets/workouts/group-fitness.png";
import fatLossImg from "@/assets/workouts/fat-loss.png";
import recoveryImg from "@/assets/workouts/recovery-stretching.png";

export const programsData = [
    {
        id: "personal-training",
        title: "Personal Training",
        image: ptImg,
        description: "One-on-one coaching tailored to your body, fitness level, and goals. Our certified trainers design personalized workout plans focusing on technique, performance, and measurable precision.",
        whyEffective: "Personal training is highly effective because it removes the guesswork from your fitness journey. A trainer provides immediate feedback on your form, ensuring you perform exercises safely and effectively. The personalized programming adapts to your progression rate, eliminating plateaus and keeping your body constantly challenged for continuous adaptation.",
        whyFollow: "If you struggle with consistency, motivation, or aren't seeing the results you want from generic internet routines, personal training provides the accountability and expertise necessary for a true transformation. It's the fastest, most direct route to your goals.",
        detailedBenefits: [
            "Customized programming aligned with your physiological needs",
            "Accountability and motivation to keep you consistent",
            "Injury prevention through expert form correction",
            "Faster, more measurable results than training alone",
            "Nutritional guidance perfectly synced with your workouts"
        ]
    },
    {
        id: "weight-training",
        title: "Weight Training",
        image: weightImg,
        description: "Build strength, improve muscle tone, and enhance performance with our premium free weights and advanced resistance machines designed for serious strength development.",
        whyEffective: "Weight training leverages the principle of progressive overload, forcing your muscles to adapt by growing thicker and stronger. It elevates your basal metabolic rate, meaning you burn more calories at a resting state. Furthermore, it improves neuromuscular efficiency, teaching your brain to recruit more muscle fibers.",
        whyFollow: "Anyone looking to radically change their body composition (replace fat with muscle), improve their functional strength for daily activities, or increase their longevity should prioritize weight training. It builds the foundation for almost every other physical pursuit.",
        detailedBenefits: [
            "Increased lean muscle mass and structural strength",
            "Elevated metabolism for continuous fat burning",
            "Enhanced bone density, reducing the risk of osteoporosis",
            "Improved joint stability and connective tissue strength",
            "Better posture and reduced lower back pain"
        ]
    },
    {
        id: "crossfit-training",
        title: "CrossFit Training",
        image: crossfitImg,
        description: "A high-intensity functional training program combining strength, cardio, agility, and endurance. Challenge your limits alongside a motivating community of fitness enthusiasts.",
        whyEffective: "CrossFit combines Olympic weightlifting, gymnastics, and high-intensity interval training (HIIT) to develop a broad, general, and inclusive fitness. The constantly varied movements at high intensity trigger a profound neuroendocrine response, leading to rapid improvements in power, speed, and cardiovascular endurance.",
        whyFollow: "If you thrive in a competitive, community-driven environment and want a program that prepares you for any physical contingency, CrossFit is unparalleled. It replaces boring gym routines with an unpredictable, highly motivating sport-like atmosphere.",
        detailedBenefits: [
            "Exceptional improvements in both aerobic and anaerobic fitness",
            "Development of elite functional strength and power",
            "High caloric burn due to the intensity of the WODs (Workout of the Day)",
            "A strong, supportive community that pushes you to excel",
            "Enhanced agility, balance, and coordination"
        ]
    },
    {
        id: "yoga-mobility",
        title: "Yoga & Mobility",
        image: yogaImg,
        description: "Restore balance between strength, flexibility, and mental well-being in our calm, temperature-controlled studio. Let expert instructors guide you through flows that improve posture and recovery.",
        whyEffective: "Yoga and mobility work directly target the parasympathetic nervous system, promoting recovery and reducing cortisol (stress hormone) levels. By taking joints through their full active range of motion, it lubricates the fascia, prevents muscular imbalances, and increases the elasticity of connective tissues.",
        whyFollow: "In our modern, seated society, mobility is often the missing link in a fitness routine. Following this program will bulletproof your joints, aid in quicker recovery from intense workouts, and provide an essential mental reset in a high-stress world.",
        detailedBenefits: [
            "Significantly increased flexibility and active range of motion",
            "Reduced mental stress and lower anxiety levels",
            "Improved posture and alleviation of chronic stiffness",
            "Better breathing mechanics and lung capacity",
            "Enhanced mind-muscle connection beneficial for other sports"
        ]
    },
    {
        id: "zumba-fitness",
        title: "Zumba Fitness",
        image: zumbaImg,
        description: "A high-energy, dance-based fitness program combining cardio exercise with rhythmic movements. Enjoy a party-like atmosphere while burning fat and boosting cardiovascular health.",
        whyEffective: "Zumba utilizes interval training methodologies—alternating fast and slow rhythms—to boost cardiovascular fitness while burning fat. The continuous, multi-directional dance movements require constant core engagement and improve cardiovascular efficiency without feeling like a traditional 'chore'.",
        whyFollow: "If you hate the monotony of the treadmill or stationary bike, Zumba offers a euphoric, music-driven alternative. It's an excellent way to get your heart rate up, burn hundreds of calories, and genuinely have fun while doing it.",
        detailedBenefits: [
            "Massive caloric burn (often 500+ calories per session)",
            "Excellent cardiovascular workout strengthening the heart",
            "Improved coordination, rhythm, and spatial awareness",
            "Full-body toning, particularly in the legs, glutes, and core",
            "A tremendous mood booster due to upbeat music and social environment"
        ]
    },
    {
        id: "boxing-mma",
        title: "Boxing & MMA Training",
        image: boxingImg,
        description: "Build strength, speed, and discipline with professional boxing equipment and combat sports tools. Elite coaching to develop high-performance self-defense and agility skills.",
        whyEffective: "Combat sports demand extraordinary anaerobic endurance, explosive power, and neurological speed. The physical conditioning required for boxing and MMA shreds body fat while building fast-twitch muscle fibers. Striking drills require intense rotational core power, offering one of the best abdominal workouts available.",
        whyFollow: "You should follow this program if you want a mentally engaging workout that teaches a practical skill. It's the ultimate stress-reliever; hitting the heavy bag or doing pad work allows you to channel aggression into focused, athletic power.",
        detailedBenefits: [
            "Elite cardiovascular conditioning and stamina",
            "Development of practical, real-world self-defense skills",
            "Exceptional core strength and rotational power",
            "Vast improvements in hand-eye coordination and reflexes",
            "Unmatched stress relief and mental toughness"
        ]
    },
    {
        id: "body-transformation",
        title: "Body Transformation",
        image: transformationImg,
        description: "A comprehensive program combining training, nutrition guidance, and tracking to reinvent your physique. Designed for members looking for visible and sustainable long-term results.",
        whyEffective: "This program works because it addresses the whole picture: resistance training to build muscle, strategic cardio to burn fat, and dietary compliance to ensure a caloric deficit or surplus. By tracking metrics meticulously, we remove emotion from the process and rely on scientific data to force your body to change.",
        whyFollow: "Choose this if you have a specific, ambitious physical goal (like preparing for an event, or wanting a radical lifestyle change) and need a definitive roadmap. The structured progression ensures you don't waste time on ineffective protocols.",
        detailedBenefits: [
            "Dramatic, visible changes in body composition",
            "Education on sustainable nutrition, ending 'yo-yo' dieting",
            "Data-driven progression tailored specifically to your metrics",
            "Comprehensive accountability from coaches",
            "A complete overhaul of daily habits and lifestyle choices"
        ]
    },
    {
        id: "hiit",
        title: "HIIT",
        image: hiitImg,
        description: "High-Intensity Interval Training designed to deliver maximum results in minimal time. Short bursts of intense exercise followed by recovery to efficiently burn fat and boost metabolism.",
        whyEffective: "HIIT induces the EPOC (Excess Post-exercise Oxygen Consumption) effect. Because you push your body to near-maximum capacity during the active intervals, your body requires significantly more energy (and calories) to return to its resting state, meaning you burn fat for hours after the workout ends.",
        whyFollow: "If you have a busy schedule and struggle to find an hour for the gym, HIIT offers a scientifically proven way to achieve cardiovascular benefits and fat loss in just 20-30 minutes. It's efficient, brutal, and highly effective.",
        detailedBenefits: [
            "Maximum caloric burn in a minimal amount of time",
            "Sustained metabolic elevation long after the workout",
            "No equipment necessary for many HIIT protocols",
            "Improvements in both aerobic and anaerobic energy systems",
            "Efficient reduction of visceral (belly) fat"
        ]
    },
    {
        id: "functional-training",
        title: "Functional Training",
        image: functionalImg,
        description: "Focus on exercises that improve real-life movement patterns. Build a stronger, more resilient body by improving balance, coordination, stability, and everyday strength.",
        whyEffective: "Functional training emphasizes multi-joint, multi-planar movements (pushing, pulling, hinging, squatting, carrying). Rather than isolating a single muscle on a machine, it trains the body as a cohesive unit, strengthening the stabilizing muscles and core dramatically.",
        whyFollow: "This is ideal for extending your 'healthspan.' If you want to move pain-free, lift heavy objects in daily life safely, and build a body that looks good because it genuinely performs well, functional training bridges the gap between gym strength and real-world capability.",
        detailedBenefits: [
            "Enhanced performance in everyday physical tasks",
            "Correction of muscular imbalances and poor movement mechanics",
            "Exceptional core stability and integrated strength",
            "Reduced risk of common injuries (sprains, strains, back pain)",
            "Improved proprioception and athletic balance"
        ]
    },
    {
        id: "strength-conditioning",
        title: "Strength & Conditioning",
        image: strengthImg,
        description: "Designed to improve power, speed, agility, and endurance. An elite program tailored for athletes and individuals aiming to elevate their overall physical capabilities.",
        whyEffective: "Utilizing periodization, this program cycles through phases of hypertrophy, maximal strength, and explosive power. It systematically applies stress to the central nervous system and muscular system using biomechanically sound lifts (squats, cleans, deadlifts) to create a highly robust athlete.",
        whyFollow: "If you want to train like a professional athlete, this is your program. It goes beyond mere aesthetics, focusing on raw performance, vertical jump, sprint speed, and unrelenting physical power.",
        detailedBenefits: [
            "Significant gains in absolute strength and explosive power",
            "Improved athletic speed and agility",
            "Toughened connective tissues and injury resilience for sports",
            "Advanced biomechanical coaching on complex lifts",
            "Conditioning protocols that build massive endurance"
        ]
    },
    {
        id: "group-fitness",
        title: "Group Fitness Classes",
        image: groupImg,
        description: "Stay motivated in a dynamic group environment suitable for all fitness levels. Experience structured workouts led by professionals for safe, consistent, and engaging training.",
        whyEffective: "The Kohlar effect states that individuals endure more discomfort and perform at a higher level when working in a group setting. Group fitness leverages social psychology; the synchronized music, the instructor's cues, and the collective energy force you to push harder than you would solo.",
        whyFollow: "Perfect for those who want a structured workout without having to think about programming. Just show up, follow the instructor, and let the group's energy carry you through a challenging and rewarding session.",
        detailedBenefits: [
            "Built-in motivation from trainers and peers",
            "Zero planning required—routines are pre-designed by experts",
            "A diverse schedule of different modalities to prevent boredom",
            "A sense of community and belonging within the gym",
            "Modifications offered to accommodate all fitness levels"
        ]
    },
    {
        id: "fat-loss",
        title: "Fat Loss Programs",
        image: fatLossImg,
        description: "Targeted workouts combined with specialized nutritional guidance to help you lose body fat sustainably. Achieve a leaner body through structured progression and healthy habits.",
        whyEffective: "This program combines metabolic resistance training with strategic steady-state cardio to maximize lipid oxidation. By coupling specific training stimulus with calculated nutritional tracking, it creates the optimal environment for the body to utilize stored fat for energy while preserving lean muscle.",
        whyFollow: "If your primary goal is the scale and the mirror, and you've struggled with plateauing, this program provides the scientific framework to break through. It demystifies fat loss, replacing fad diets with sustainable, physiological principles.",
        detailedBenefits: [
            "Accelerated and sustainable reduction in body fat percentage",
            "Preservation of lean muscle mass during a caloric deficit",
            "Improved insulin sensitivity and metabolic health",
            "Education on macronutrients and energy balance",
            "Enhanced energy levels and cardiovascular health"
        ]
    },
    {
        id: "recovery-stretching",
        title: "Recovery & Stretching",
        image: recoveryImg,
        description: "Essential for maintaining peak performance. Focus on deep stretching, mobility work, and muscle relaxation to accelerate recovery and reduce the risk of structural injuries.",
        whyEffective: "Intense training creates micro-tears in the muscle and elevates systemic inflammation. Active recovery protocols (like myofascial release, dynamic stretching, and pneumatic compression) increase blood flow, flushing out metabolic waste products (like lactic acid) and delivering nutrients necessary for tissue repair.",
        whyFollow: "You don't grow or get stronger in the gym; you progress during recovery. If you are constantly sore, feeling fatigued, or hitting performance plateaus, prioritizing a dedicated recovery program will drastically improve your central nervous system readiness for your next session.",
        detailedBenefits: [
            "Drastically reduced Delayed Onset Muscle Soreness (DOMS)",
            "Restoration of optimal muscle length and joint mechanics",
            "Down-regulation of the nervous system for better sleep quality",
            "Prevention of overuse injuries and tendonitis",
            "Increased longevity in your training career"
        ]
    }
];
