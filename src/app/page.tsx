'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Footer from '@/components/Footer'
import BlogCard from '@/components/BlogCard'
import { Container, SimpleGrid, Heading, Box, Text } from '@chakra-ui/react'

const POSTS = [
  {
    title: "Getting Started with Next.js 15",
    description: "Explore the new features in Next.js 15 including the App Router and Server Actions.",
    date: "Dec 17, 2025",
    tags: ["Next.js", "React"],
    slug: "getting-started-nextjs"
  },
  {
    title: "Why Vanilla CSS is still cool",
    description: "CSS modules offer scoped styling without the overhead of runtime libraries.",
    date: "Dec 10, 2025",
    tags: ["CSS", "Design"],
    slug: "vanilla-css-cool"
  },
  {
    title: "Building Dark Mode UIs",
    description: "Tips and tricks for designing accessible and beautiful dark themes.",
    date: "Nov 28, 2025",
    tags: ["UI/UX", "Chakra UI"],
    slug: "dark-mode-ui"
  }
]

export default function Home() {
  return (
    <Box bg="black" minH="100vh" color="white">
      <Navbar />
      <Hero />
      <About />

      <Container maxW={'7xl'} py={16} id="blog">
        <Heading as="h2" mb={10} fontSize="4xl">
          Latest <Text as="span" color="cyan.400">Posts</Text>
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={10}>
          {POSTS.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </SimpleGrid>
      </Container>

      <Footer />
    </Box>
  );
}
