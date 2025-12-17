'use client'

import { Box, Container, Heading, Text, Stack } from '@chakra-ui/react'

export default function About() {
    return (
        <Box id="about" py={20} bg="gray.900">
            <Container maxW={'4xl'}>
                <Stack gap={4} as={Container} maxW={'3xl'} textAlign={'center'}>
                    <Heading fontSize={'3xl'} color="white">About Me</Heading>
                    <Text color={'gray.400'} fontSize={'xl'}>
                        I am a passionate developer who loves exploring new technologies.
                        When I&apos;m not coding, I&apos;m probably writing about it or exploring the outdoors.
                        Specializing in modern web development with a focus on UI/UX.
                    </Text>
                </Stack>
            </Container>
        </Box>
    )
}
