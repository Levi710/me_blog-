'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Container, Heading, Text, Box, Tag, Stack } from '@chakra-ui/react'
import { useParams } from 'next/navigation'

export default function BlogPost() {
    const params = useParams();
    const slug = params?.slug;

    const content = `
    This is a placeholder for the blog post content for slug: ${slug}.
    
    In a real application, this would fetch Markdown or MDX content from the file system or a CMS.
    
    Next.js 15 introduces powerful tools for building web applications...
  `

    return (
        <Box bg="black" minH="100vh" color="white">
            <Navbar />
            <Container maxW={'4xl'} pt={32} pb={16}>
                <Tag.Root colorPalette="cyan" mb={4}>
                    <Tag.Label>Next.js</Tag.Label>
                </Tag.Root>
                <Heading as="h1" size="2xl" mb={6} color="white">
                    Blog Post Title: {slug}
                </Heading>
                <Stack direction="row" align="center" gap={2} mb={10} color="gray.400" separator={<Text>•</Text>}>
                    <Text>By Levi</Text>
                    <Text>Dec 17, 2025</Text>
                </Stack>

                <Box color="gray.300" fontSize="lg" lineHeight="1.8" whiteSpace="pre-line">
                    {content}
                </Box>
            </Container>
            <Footer />
        </Box>
    );
}
