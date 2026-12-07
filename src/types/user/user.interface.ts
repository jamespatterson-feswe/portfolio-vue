export interface User {
  firstName: string
  lastName: string
  age: number
  location: string
  zip: number
  title: string
  intro: string
  showcasedSkills: string
  downloadText: string
  downloadType: {
    pdf: {
      text: string
      link: string
    }
    docx: {
      text: string
      link: string
    }
  }
  skills: Skill[]
}

export interface Skill {
  name: string
  experience: number
}

export interface AnimatedSkill extends Skill {
  left: number
  duration: number
  delay: number
  rotation: number
  zIndex: number
  opacity: number
}
