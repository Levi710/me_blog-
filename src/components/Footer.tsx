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
                maxW={'6xl'}
                py={4}>
                <Stack
                    direction={{ base: 'column', md: 'row' }}
                    gap={4}
                    justify={{ base: 'center', md: 'space-between' }}
                    align={{ base: 'center', md: 'center' }}>
                    <Text>© {new Date().getFullYear()} Levi. All rights reserved.</Text>
                    <Stack direction={'row'} gap={6}>
                        <IconButton asChild aria-label="Github" variant="ghost" colorPalette="whiteAlpha">
                            <a href="https://github.com/Levi710" target="_blank" rel="noopener noreferrer">
                                <FaGithub />
                            </a>
                        </IconButton>
                        <IconButton asChild aria-label="Twitter" variant="ghost" colorPalette="cyan">
                            <a href="#">
                                <FaTwitter />
                            </a>
                        </IconButton>
                        <IconButton asChild aria-label="LinkedIn" variant="ghost" colorPalette="cyan">
                            <a href="#">
                                <FaLinkedin />
                            </a>
                        </IconButton>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    )
}
