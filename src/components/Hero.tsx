'use client'

import { Container, Stack, Flex, Box, Heading, Text, Button } from '@chakra-ui/react'
import NextLink from 'next/link'

export default function Hero() {
    return (
        <Container maxW={'7xl'} pt={20}>
            <Stack
                align={'center'}
                gap={{ base: 8, md: 10 }}
                py={{ base: 20, md: 28 }}
                direction={{ base: 'column', md: 'row' }}>
                <Stack flex={1} gap={{ base: 5, md: 10 }}>
                    <Heading
                        lineHeight={1.1}
                        fontWeight={600}
                        fontSize={{ base: '3xl', sm: '4xl', lg: '6xl' }}>
                        <Text
                            as={'span'}
                            position={'relative'}
                            _after={{
                                content: "''",
                                width: 'full',
                                height: '30%',
                                position: 'absolute',
                                bottom: 1,
                                left: 0,
                                bg: 'cyan.400',
                                zIndex: -1,
                                opacity: 0.3
                            }}>
                            Hey, I&apos;m Levi
                        </Text>
                        <br />
                        <Text as={'span'} color={'cyan.400'}>
                            Developer & Creator
                        </Text>
                    </Heading>
                    <Text color={'gray.400'}>
                        I build things for the web. This is my personal space where I share my thoughts on coding, tech, and everything in between.
                    </Text>
                    <Stack gap={{ base: 4, sm: 6 }} direction={{ base: 'column', sm: 'row' }}>
                        <Button
                            asChild
                            rounded={'full'}
                            size={'lg'}
                            fontWeight={'normal'}
                            px={6}
                            colorPalette={'cyan'}>
                            <NextLink href="/blog">Read Blog</NextLink>
                        </Button>
                        <Button
                            asChild
                            rounded={'full'}
                            size={'lg'}
                            fontWeight={'normal'}
                            px={6}
                            variant="outline"
                            colorPalette="cyan">
                            <NextLink href="#about">👋 About Me</NextLink>
                        </Button>
                    </Stack>
                </Stack>
                <Flex
                    flex={1}
                    justify={'center'}
                    align={'center'}
                    position={'relative'}
                    w={'full'}>
                    {/* Static Hero Image */}
                    <Box
                        position={'relative'}
                        rounded={'2xl'}
                        boxShadow={'2xl'}
                        width={'full'}
                        overflow={'hidden'}>
                        <Box
                            h={'400px'}
                            // Simple gradient
                            bg="linear-gradient(to right, #00BCD4, #7C4DFF)"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            color="white"
                            fontSize="2xl"
                            fontWeight="bold"
                        >
                            [Your Image Here]
                        </Box>
                    </Box>
                </Flex>
            </Stack>
        </Container>
    )
}
