import { PrismaClient } from '@prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'

const adapter = new PrismaBetterSqlite3({ url: 'dev.db' })
const prisma = new PrismaClient({ adapter })

const scheduleData = [
    {
        day: "Monday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:30 AM", task: "Lecture: CSSD 314", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "01:00 PM", task: "Lecture: BUPE 362", type: "lecture", cat: "Finance", energy: "High" },
            { time: "02:30 PM", task: "Revision & Synthesis", type: "review", cat: "Design", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:30 PM", task: "Bible Studies", type: "spiritual", cat: "Spiritual", energy: "Mid" }
        ]
    },
    {
        day: "Tuesday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:30 AM", task: "Lecture: AI (Artificial Intelligence)", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "10:00 AM", task: "Lecture: CSSD 314", type: "lecture", cat: "Hacking", energy: "Mid" },
            { time: "01:00 PM", task: "Lecture: CSSD 312", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "02:30 PM", task: "Revision & Synthesis", type: "review", cat: "Finance", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:30 PM", task: "Bible Studies", type: "spiritual", cat: "Spiritual", energy: "Mid" }
        ]
    },
    {
        day: "Wednesday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:30 AM", task: "Lecture: BUPE 362", type: "lecture", cat: "Finance", energy: "High" },
            { time: "10:00 AM", task: "Cluster Alpha: Finance & Design Focus", type: "skill", cat: "Design", energy: "High" },
            { time: "11:30 AM", task: "Lecture: BUPE 362", type: "lecture", cat: "Finance", energy: "Mid" },
            { time: "01:00 PM", task: "Lecture: BUEA 364", type: "lecture", cat: "Finance", energy: "High" },
            { time: "02:30 PM", task: "Revision & Synthesis", type: "review", cat: "Design", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:30 PM", task: "Bible Studies", type: "spiritual", cat: "Spiritual", energy: "Mid" }
        ]
    },
    {
        day: "Thursday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:30 AM", task: "Lecture: CSSD 312", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "10:00 AM", task: "Lecture: CSSD 312", type: "lecture", cat: "Hacking", energy: "Mid" },
            { time: "01:00 PM", task: "Lecture: CSSD 142", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "02:30 PM", task: "Lecture: CSSD 142", type: "lecture", cat: "Hacking", energy: "Mid" },
            { time: "03:30 PM", task: "Revision & Synthesis", type: "review", cat: "Finance", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:30 PM", task: "Bible Studies", type: "spiritual", cat: "Spiritual", energy: "Mid" }
        ]
    },
    {
        day: "Friday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:30 AM", task: "Lecture: CSBC 352", type: "lecture", cat: "Hacking", energy: "High" },
            { time: "02:30 PM", task: "Cluster Beta: Hacking & Finance Focus", type: "skill", cat: "Hacking", energy: "High" },
            { time: "04:00 PM", task: "Revision & Synthesis", type: "review", cat: "Finance", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:30 PM", task: "Bible Studies", type: "spiritual", cat: "Spiritual", energy: "Mid" }
        ]
    },
    {
        day: "Saturday",
        items: [
            { time: "05:00 AM", task: "Prayers & Spiritual Grounding", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:00 AM", task: "Sermon Immersion", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "09:00 AM", task: "Weekly Summary Review", type: "review", cat: "Hacking", energy: "Mid" },
            { time: "11:00 AM", task: "Core Review", type: "lecture", cat: "Finance", energy: "Mid" },
            { time: "01:00 PM", task: "Advanced Synthesis", type: "lecture", cat: "Design", energy: "High" },
            { time: "03:00 PM", task: "Self-Directed Course Exploration", type: "skill", cat: "Hacking", energy: "High" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "08:00 PM", task: "Word of God: Deep Study", type: "spiritual", cat: "Spiritual", energy: "High" }
        ]
    },
    {
        day: "Sunday",
        items: [
            { time: "05:00 AM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "09:00 AM", task: "Gospel Immersion", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "11:00 AM", task: "Spiritual Anchor Block", type: "spiritual", cat: "Spiritual", energy: "Mid" },
            { time: "01:00 PM", task: "Forward-looking Domains", type: "skill", cat: "Hacking", energy: "High" },
            { time: "03:00 PM", task: "Revision & Preparation", type: "review", cat: "Finance", energy: "Mid" },
            { time: "05:00 PM", task: "Prayers", type: "spiritual", cat: "Spiritual", energy: "Low" },
            { time: "07:00 PM", task: "Weekly Strategy", type: "skill", cat: "Design", energy: "High" }
        ]
    }
];

async function main() {
  // Create a default user
  const user = await prisma.user.upsert({
    where: { username: 'lawvic' },
    update: {},
    create: {
      username: 'lawvic',
      password: 'password123', // In a real app, this would be hashed
      settings: {
        create: {
          focusTime: 25,
          breakTime: 5,
        }
      }
    },
  })

  console.log({ user })

  // Seed tasks
  for (const dayData of scheduleData) {
    for (const item of dayData.items) {
      await prisma.task.create({
        data: {
          userId: user.id,
          day: dayData.day,
          time: item.time,
          title: item.task,
          type: item.type,
          category: item.cat,
          energy: item.energy,
        },
      })
    }
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
