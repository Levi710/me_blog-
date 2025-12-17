'use client'

import {
    Box,
    Flex,
    Text,
    IconButton,
    Stack,
    Link,
    Container,
} from '@chakra-ui/react'
import { FaGithub, FaTwitter, FaLinkedin, FaBars, FaTimes } from 'react-icons/fa'
import NextLink from 'next/link'
import { useState } from 'react'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const onToggle = () => setOpen(!open)

    return (
        <Box position="fixed" w="100%" zIndex={100} backdropFilter="blur(10px)" bg="rgba(0,0,0,0.5)" borderBottom="1px solid" borderColor="whiteAlpha.100">
            <Container maxW="container.xl">
                <Flex
                    minH={'60px'}
                    py={{ base: 2 }}
                    align={'center'}
                >
                    <Flex flex={{ base: 1, md: 'auto' }} ml={{ base: -2 }} display={{ base: 'flex', md: 'none' }}>
                        <IconButton
                            onClick={onToggle}
                            variant={'ghost'}
                            aria-label={'Toggle Navigation'}
                        >
                            {open ? <FaTimes /> : <FaBars />}
                        </IconButton>
                    </Flex>
                    <Flex flex={{ base: 1 }} justify={{ base: 'center', md: 'start' }}>
                        <Text
                            textAlign={{ base: 'center', md: 'left' }}
                            fontFamily={'heading'}
                            fontWeight="bold"
                            fontSize="xl"
                            color="white">
                            Levi<Text as="span" color="cyan.400">.</Text>
                        </Text>

                        <Flex display={{ base: 'none', md: 'flex' }} ml={10}>
                            <DesktopNav />
                        </Flex>
                    </Flex>

                    <Stack
                        flex={{ base: 1, md: 0 }}
                        justify={'flex-end'}
                        direction={'row'}
                        gap={4}>
                        {/* Socials - Simplified to basic Links with Icons */}
                        <Link href="https://github.com/Levi710" target="_blank" color="white" _hover={{ color: 'cyan.400' }}>
                            <FaGithub size={20} />
                        </Link>
                        <Link href="#" color="white" _hover={{ color: 'cyan.400' }}>
                            <FaTwitter size={20} />
                        </Link>
                        <Link href="#" color="white" _hover={{ color: 'cyan.400' }}>
                            <FaLinkedin size={20} />
                        </Link>
                    </Stack>
                </Flex>

                {open && (
                    <Box pb={4} display={{ md: 'none' }}>
                        <MobileNav />
                    </Box>
                )}
            </Container>
        </Box>
    )
}

const DesktopNav = () => {
    return (
        <Stack direction={'row'} gap={4}>
            {NAV_ITEMS.map((navItem) => (
                <Box key={navItem.label}>
                    <Link
                        asChild
                        p={2}
                        fontSize={'sm'}
                        fontWeight={500}
                        color={'gray.200'}
                        _hover={{
                            textDecoration: 'none',
                            color: 'white',
                        }}>
                        <NextLink href={navItem.href ?? '#'}>
                            {navItem.label}
                        </NextLink>
                    </Link>
                </Box>
            ))}
        </Stack>
    )
}

const MobileNav = () => {
    return (
        <Stack bg={'black'} p={4} display={{ md: 'none' }}>
            {NAV_ITEMS.map((navItem) => (
                <MobileNavItem key={navItem.label} {...navItem} />
            ))}
        </Stack>
    )
}

const MobileNavItem = ({ label, href }: NavItem) => {
    return (
        <Stack gap={4}>
            <Link
                asChild
                py={2}
                _hover={{
                    textDecoration: 'none',
                }}>
                <NextLink href={href ?? '#'}>
                    <Flex justify={'space-between'} align={'center'}>
                        <Text fontWeight={600} color={'gray.200'}>
                            {label}
                        </Text>
                    </Flex>
                </NextLink>
            </Link>
        </Stack>
    )
}

interface NavItem {
    label: string
    subLabel?: string
    children?: Array<NavItem>
    href?: string
}

const NAV_ITEMS: Array<NavItem> = [
    {
        label: 'Home',
        href: '/',
    },
    {
        label: 'Blog',
        href: '/blog',
    },
    {
        label: 'About',
        href: '/#about',
    },
]
