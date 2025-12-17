'use client'

import { Box, Heading, Text, Stack, Link as ChakraLink } from '@chakra-ui/react'
import NextLink from 'next/link'

interface BlogCardProps {
    title: string;
    description: string;
    date: string;
    tags: string[];
    slug: string;
}

export default function BlogCard({ title, description, date, slug }: BlogCardProps) {
    return (
        <ChakraLink asChild _hover={{ textDecoration: 'none' }}>
            <NextLink href={`/blog/${slug}`}>
                <Box p={5} shadow="md" borderWidth="1px" rounded="md" _hover={{ shadow: 'lg', borderColor: 'cyan.400' }} transition="all 0.2s">
                    <Stack>
                        <Heading fontSize="xl" truncate>{title}</Heading>
                        <Text mt={2} lineClamp={2} color="gray.400">{description}</Text>
                        <Text fontSize="sm" color="gray.500" mt={4}>{date}</Text>
                    </Stack>
                </Box>
            </NextLink>
        </ChakraLink>
    )
}
