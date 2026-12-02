/**
 * Coaching focus areas — not individual coach profiles.
 * Replace with verified trainer records (name, credentials, photo) when available.
 */
export const trainers = [
  {
    id: "trainer-1",
    nameKey: "trainers.items.t1.name",
    specialtyKey: "trainers.items.t1.specialty",
    experienceKey: "trainers.items.t1.experience",
    imageId: "facility-strength",
  },
  {
    id: "trainer-2",
    nameKey: "trainers.items.t2.name",
    specialtyKey: "trainers.items.t2.specialty",
    experienceKey: "trainers.items.t2.experience",
    imageId: "program-sc",
  },
  {
    id: "trainer-3",
    nameKey: "trainers.items.t3.name",
    specialtyKey: "trainers.items.t3.specialty",
    experienceKey: "trainers.items.t3.experience",
    imageId: "program-muscle",
  },
  {
    id: "trainer-4",
    nameKey: "trainers.items.t4.name",
    specialtyKey: "trainers.items.t4.specialty",
    experienceKey: "trainers.items.t4.experience",
    imageId: "program-personal",
  },
] as const;
