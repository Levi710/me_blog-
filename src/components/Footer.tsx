'use client'

import {
    Box,
    Container,
    Stack,
    Text,
    IconButton,
} from '@chakra-ui/react'
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
    return (
        <Box
            bg="black"
            color="gray.200"
            borderTop="1px solid"
            borderColor="gray.800">
            <Container
                as={Stack}
                maxW={'6xl'}
                py={4}
                direction={{ base: 'column', md: 'row' }}
                gap={4}
                justify={{ base: 'center', md: 'space-between' }}
                align={{ base: 'center', md: 'center' }}>
                <Text>© {new Date().getFullYear()} Levi. All rights reserved.</Text>
                <Stack direction={'row'} gap={6}>
                    <IconButton as="a" href="https://github.com/Levi710" target="_blank" aria-label="Github" variant="ghost" colorPalette="whiteAlpha"> <FaGithub /> </IconButton>
                    <IconButton as="a" href="#" aria-label="Twitter" variant="ghost" colorPalette="cyan"> <FaTwitter /> </IconButton>
                    <IconButton as="a" href="#" aria-label="LinkedIn" variant="ghost" colorPalette="cyan"> <FaLinkedin /> </IconButton>
                </Stack>
            </Container>
        </Box>
    )
}
