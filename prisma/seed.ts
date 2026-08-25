import { PrismaClient, BlogCategory, PostStatus, ProjectStatus, MilestoneStatus } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting Prisma Seed...')

  // --- Users ---
  const adminPassword = await bcrypt.hash('Admin@BrcStar2024', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@brcstar.in' },
    update: {},
    create: {
      email: 'admin@brcstar.in',
      name: 'BRC STAR Admin',
      hashedPassword: adminPassword,
      role: 'ADMIN',
    },
  })
  console.log(`Upserted Admin User: ${admin.email}`)

  const clientPassword = await bcrypt.hash('Client@Demo2024', 10)
  const client = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      name: 'Sample Client',
      hashedPassword: clientPassword,
      role: 'CLIENT',
      company: 'Sample Enterprise Pvt Ltd',
    },
  })
  console.log(`Upserted Client User: ${client.email}`)

  const teamPassword = await bcrypt.hash('Team@BrcStar2024', 10)
  const teamMember = await prisma.user.upsert({
    where: { email: 'team@brcstar.in' },
    update: {},
    create: {
      email: 'team@brcstar.in',
      name: 'Team Member',
      hashedPassword: teamPassword,
      role: 'TEAM_MEMBER',
    },
  })
  console.log(`Upserted Team Member: ${teamMember.email}`)

  // --- Services ---
  const services = [
    {
      title: 'Website Development',
      slug: 'website-development',
      shortDescription: 'From landing pages to enterprise-grade web platforms, built with modern technologies for performance and scalability.',
      longDescription: 'We design and develop websites that go beyond aesthetics — from conversion-focused landing pages to complex multi-tenant web platforms. Our approach is rooted in scalable architecture, performance optimization, and maintainable codebases using technologies like Next.js, React, and Node.js.',
      features: ['Responsive Design', 'SEO Optimization', 'CMS Integration', 'Performance Optimization', 'Security Hardening'],
      sortOrder: 1,
    },
    {
      title: 'App Development',
      slug: 'app-development',
      shortDescription: 'Native and cross-platform mobile applications engineered for performance and user engagement.',
      longDescription: 'We build mobile applications across Android, iOS, and cross-platform frameworks. Whether you need a consumer-facing app or an enterprise mobility solution, our development process emphasizes clean architecture, offline-first capabilities, and seamless API integration.',
      features: ['Android Development', 'iOS Development', 'Cross-Platform (React Native)', 'App Store Optimization', 'Push Notifications'],
      sortOrder: 2,
    },
    {
      title: 'Enterprise Solutions',
      slug: 'enterprise-solutions',
      shortDescription: 'Scalable enterprise portals, ERP modules, and API ecosystems for complex business operations.',
      longDescription: 'For organizations requiring multi-vendor portals, ERP integrations, or custom workflow automation, we architect enterprise-grade solutions designed for scale, security, and interoperability. Our systems are built to handle complex role-based access, real-time data processing, and multi-tenant architectures.',
      features: ['Multi-vendor Portals', 'ERP Integration', 'API Ecosystem Design', 'Role-Based Access', 'Workflow Automation'],
      sortOrder: 3,
    },
    {
      title: 'Digital Consulting',
      slug: 'digital-consulting',
      shortDescription: 'Technology strategy and digital transformation advisory for growing businesses.',
      longDescription: 'Our consulting practice helps businesses navigate technology decisions with clarity. From technology audits and architecture reviews to complete digital transformation roadmaps, we provide actionable guidance grounded in real-world implementation experience.',
      features: ['Technology Audit', 'Architecture Consulting', 'Digital Roadmap', 'Vendor Evaluation', 'Growth Strategy'],
      sortOrder: 4,
    },
    {
      title: 'UI/UX Design',
      slug: 'ui-ux-design',
      shortDescription: 'User-centered design for digital products that balance business goals with user needs.',
      longDescription: 'Great products start with great design. We conduct user research, create detailed wireframes and interactive prototypes, and develop comprehensive design systems that ensure consistency and usability across every touchpoint of your digital product.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
      sortOrder: 5,
    },
  ]

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    })
  }
  console.log(`Upserted ${services.length} Services`)

  // --- Blogs ---
  const blogs = [
    {
      title: '[Sample] Building Scalable Web Applications with Next.js',
      slug: 'sample-building-scalable-web-apps-nextjs',
      category: 'WEB_DEV' as BlogCategory,
      status: 'PUBLISHED' as PostStatus,
      publishedAt: new Date(),
      excerpt: 'Learn about the core concepts of building highly scalable enterprise web applications with Next.js and React.',
      content: 'Next.js provides a comprehensive framework for building robust, scalable web applications. With features like Server-Side Rendering (SSR), Static Site Generation (SSG), and incremental static regeneration, developers can ensure optimal performance and SEO out of the box.\n\nIn this sample post, we cover the basics of setting up a scalable architecture using Next.js, handling complex state, and optimizing API routes.',
      tags: ['Next.js', 'React', 'Web Development'],
      authorId: admin.id,
    },
    {
      title: '[Sample] Mobile App Development: Choosing the Right Platform',
      slug: 'sample-mobile-app-development-choosing-platform',
      category: 'APP_DEV' as BlogCategory,
      status: 'PUBLISHED' as PostStatus,
      excerpt: 'A comprehensive guide to help you choose between native and cross-platform approaches for your mobile application.',
      content: 'Choosing the right platform for mobile app development can be challenging. Native apps offer top-tier performance and deep integration with device hardware, while cross-platform frameworks like React Native provide faster development cycles and code reuse.\n\nThis article breaks down the pros and cons of each approach to help businesses make an informed decision.',
      tags: ['Mobile', 'Android', 'iOS', 'React Native'],
      authorId: admin.id,
    },
    {
      title: '[Sample] Enterprise Digital Transformation: A Strategic Approach',
      slug: 'sample-enterprise-digital-transformation',
      category: 'ENTERPRISE' as BlogCategory,
      status: 'DRAFT' as PostStatus,
      excerpt: 'Explore the fundamental strategies and steps necessary to successfully execute digital transformation in large enterprises.',
      content: 'Digital transformation goes beyond simply upgrading technology—it requires a holistic approach that encompasses people, processes, and culture. Successful enterprise transformation involves securing leadership buy-in, adopting agile methodologies, and fostering an environment of continuous innovation.\n\nThis article discusses the key pillars of a successful digital transformation strategy.',
      tags: ['Enterprise', 'Digital Transformation', 'Strategy'],
      authorId: admin.id,
    },
  ]

  for (const b of blogs) {
    // Note: If 'post' model is actually named 'blog' or 'article' in the schema, update accordingly
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: {},
      create: b,
    })
  }
  console.log(`Upserted ${blogs.length} Blog Posts`)

  // --- Projects ---
  const projects = [
    {
      title: '[Illustrative] E-Commerce Platform Modernization',
      slug: 'illustrative-ecommerce-modernization',
      description: 'Illustrative project — A comprehensive modernization of a legacy e-commerce platform, migrating from monolithic architecture to a modern, scalable microservices-based solution.',
      industry: 'Retail',
      status: 'DELIVERED' as ProjectStatus,
      techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
      isPortfolioVisible: true,
      portfolioDescription: 'Illustrative project — This is a placeholder case study demonstrating the portfolio layout. Real project details will be added upon completion.',
      clientId: client.id,
      milestones: {
        create: [
          {
            title: 'Discovery & Architecture',
            description: 'Defining system requirements and core architecture.',
            status: 'COMPLETED' as MilestoneStatus
          },
          {
            title: 'Platform Migration',
            description: 'Migrating legacy data to the new infrastructure.',
            status: 'COMPLETED' as MilestoneStatus
          }
        ]
      }
    },
    {
      title: '[Illustrative] Healthcare Management Portal',
      slug: 'illustrative-healthcare-portal',
      description: 'Illustrative project — A patient-facing healthcare management portal with appointment scheduling, medical records access, and provider communication features.',
      industry: 'Healthcare',
      status: 'IN_PROGRESS' as ProjectStatus,
      techStack: ['React', 'Node.js', 'MongoDB', 'Docker'],
      isPortfolioVisible: true,
      portfolioDescription: 'Illustrative project — Placeholder demonstrating the case study format.',
      clientId: client.id,
      milestones: {
        create: [
          {
            title: 'UI/UX Design Phase',
            description: 'Wireframing and prototyping the patient dashboard.',
            status: 'COMPLETED' as MilestoneStatus
          },
          {
            title: 'Backend Integration',
            description: 'Connecting to existing hospital APIs.',
            status: 'IN_PROGRESS' as MilestoneStatus
          }
        ]
      }
    }
  ]

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    })
  }
  console.log(`Upserted ${projects.length} Projects`)

  console.log('--- Seed Data Summary ---')
  console.log('- 3 Users')
  console.log('- 5 Services')
  console.log('- 3 Blog Posts')
  console.log('- 2 Projects (with milestones)')
  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
