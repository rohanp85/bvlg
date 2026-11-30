/**
 * Testimonials (CMS-managed; Figma "Testimonials" 124:5803). Dev notes: "Learner voices linked to
 * real courses. No photos of testimony givers." "Testimonials from CMS with written consent
 * recorded." Real testimonials and consent are an open item, so the published list is empty.
 *
 * DESIGN_FIXTURE_TESTIMONIALS are the Figma placeholders, shown only in development / design QA
 * builds (LMS_ALLOW_DESIGN_FIXTURES) so the layout can be checked. They are never real voices.
 */
export interface Testimonial {
  quote: string;
  courseSlug: string;
  /** Fallback when the course is not in the catalogue */
  courseTitle: string;
  name: string;
  role: string;
  city: string;
  /** Rust "featured" card in the grid */
  highlight?: boolean;
}

export interface FeaturedVideoTestimonial extends Omit<Testimonial, "highlight"> {
  videoUrl: string;
  captionsUrl?: string;
  poster: string;
  duration: string;
}

export const TESTIMONIALS: Testimonial[] = [];
export const FEATURED_VIDEO: FeaturedVideoTestimonial | null = null;

export const DESIGN_FIXTURE_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "This course helped me understand the importance of traditional practices and how to incorporate them into my daily routine.",
    courseSlug: "rajaswala-paricharya",
    courseTitle: "Rajaswala Paricharya",
    name: "Priya Sharma",
    role: "Woman",
    city: "Delhi",
  },
  {
    quote:
      "The Holistic Parenting course gave me a deeper understanding of my child's needs. I learned practical ways to support my child's emotional, physical, and mental development. The lessons are easy to understand and apply in everyday life. This course has made my parenting journey more mindful and meaningful.",
    courseSlug: "holistic-parenting-0-to-5-years",
    courseTitle: "Holistic Parenting - 0 to 5 years",
    name: "Ananya Verma",
    role: "Parent",
    city: "Lucknow",
    highlight: true,
  },
  {
    quote:
      "An insightful learning experience that helped me explore traditional knowledge related to pregnancy and child development.",
    courseSlug: "vedic-garbha-vigyan-encyclopedia",
    courseTitle: "Vedic Garbha Vigyan (Encyclopedia)",
    name: "Neha Gupta",
    role: "Parent",
    city: "Jaipur",
  },
  {
    quote:
      "The course introduced me to the values and teaching principles of Gurukul education in a clear and meaningful way.",
    courseSlug: "gurukul-shiksha",
    courseTitle: "Gurukul Shiksha",
    name: "Amit Mishra",
    role: "Teacher",
    city: "Kanpur",
  },
  {
    quote:
      "I gained a new perspective on understanding time through the traditional Indian calendar and its cultural significance.",
    courseSlug: "tithi-darshika",
    courseTitle:
      "Tithi Darshika - A workshop for understanding time the Bhartiya way",
    name: "Rahul Singh",
    role: "Student",
    city: "Varanasi",
  },
  {
    quote:
      "A valuable learning experience that helped me appreciate Sanskrit literature and explore the depth of traditional knowledge.",
    courseSlug: "raghuveer-gadyam-learning-intensive",
    courseTitle: "Raghuveer Gadyam Learning Intensive",
    name: "Sandeep Joshi",
    role: "Knowledge seeker",
    city: "Pune",
  },
];

/** "Write a testimonial" / "Record a video": the form tool is TBC, so they open an email to us. */
export const SHARE_LINKS = {
  write: "mailto:contactus@brahmvarchas.org?subject=My%20Brahm%20Varchas%20story",
  video: "mailto:contactus@brahmvarchas.org?subject=Video%20testimonial%20for%20Brahm%20Varchas",
};
