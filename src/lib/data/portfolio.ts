import { siteLinks } from '$lib/config/links.js';

export interface ProjectSpec {
	label: string;
	value: string;
}

export interface Project {
	slug: string;
	title: string;
	subtitle: string;
	domain: string;
	year: string;
	summary: string;
	highlights: string[];
	stack: string[];
	specs: ProjectSpec[];
	overview: string;
	architecture: string[];
	outcomes: string[];
	repoUrl: string;
}

export interface ExperienceItem {
	role: string;
	company: string;
	period: string;
	focus: string;
	description: string;
}

export interface EducationItem {
	institution: string;
	degree: string;
	period: string;
	score: string;
}

export interface SkillGroup {
	category: string;
	code: string;
	items: string[];
}

export interface RecognitionItem {
	title: string;
	issuer: string;
	year: string;
	type: 'Hackathon' | 'Certification';
	detail: string;
}

export const profile = {
	name: 'Mithun S',
	role: 'Embedded Systems, IoT & EV Hardware Engineer',
	tagline:
		'Designing deterministic firmware, battery management systems, and custom PCB hardware—backed by full-stack software capabilities.',
	bio: 'Electrical and Electronics Engineering undergraduate at Sri Eshwar College of Engineering (2023–2027) with a Diploma in EEE. I build real-time embedded controllers, EV battery monitoring architectures, and hardware-software interfaces from schematic to firmware.',
	location: 'Coimbatore, Tamil Nadu, India',
	email: siteLinks.email,
	links: {
		github: siteLinks.social.github,
		linkedin: siteLinks.social.linkedin,
		coddy: siteLinks.social.coddy,
		resumePdf: siteLinks.resumePdf
	}
};

export const projects: Project[] = [
	{
		slug: 'iot-mushroom-farm-controller',
		title: 'IoT-Enabled Mushroom Farm Controller',
		subtitle: 'Offline-capable closed-loop microclimate & thermal actuation system',
		domain: 'Embedded & IoT',
		year: '2025',
		summary:
			'Designed and deployed an offline-capable thermal controller using waterproof DS18B20 1-Wire sensors and real-time closed-loop actuation firmware for high-moisture grow-room environments.',
		highlights: [
			'Offline-capable thermal controller using waterproof DS18B20 1-Wire sensors to maintain grow-room microclimates within strict thresholds.',
			'Real-time closed-loop actuation firmware for high-moisture thermal management, incorporating motor drive principles and precise feedback control.'
		],
		stack: ['C / C++', 'ESP32', 'DS18B20 (1-Wire)', 'Closed-Loop Control', 'Motor Drivers', 'RTOS'],
		specs: [
			{ label: 'Sensing', value: 'Waterproof DS18B20 (1-Wire Bus)' },
			{ label: 'Control Loop', value: 'Real-Time Closed-Loop Actuation' },
			{ label: 'Operation Mode', value: 'Offline-Capable Autonomous' },
			{ label: 'Environment', value: 'High-Moisture Grow-Room' }
		],
		overview:
			'Mushroom cultivation requires tight temperature and humidity stability, while commercial grow-rooms often suffer from unreliable internet connectivity and high-moisture conditions that degrade standard electronics. This system provides deterministic, offline-first microclimate regulation.',
		architecture: [
			'Multi-point temperature acquisition over a 1-Wire bus using waterproof DS18B20 probes engineered for condensation-heavy environments.',
			'Deterministic control firmware executing threshold checks and hysteresis/feedback logic to drive ventilation and thermal actuators.',
			'Motor drive stage with protective isolation and feedback control to regulate airflow and thermal exchange without oscillation.'
		],
		outcomes: [
			'Maintained grow-room thermal thresholds reliably even during complete network outages.',
			'Eliminated sensor drift and moisture-induced faults by standardizing on sealed 1-Wire probes and robust actuation timing.'
		],
		repoUrl: siteLinks.projects['iot-mushroom-farm-controller']
	},
	{
		slug: 'voltas-battery-management-system',
		title: 'Battery Management System (VOLTAS)',
		subtitle: 'EV battery monitoring, cell balancing & thermal safety architecture',
		domain: 'EV & Powertrain',
		year: '2025',
		summary:
			'Developed an EV battery management and monitoring system engineered to optimize cell balancing, enforce thermal safety limits, and track real-time State-of-Charge (SoC).',
		highlights: [
			'EV battery management & monitoring system optimizing cell balancing and pack longevity.',
			'Continuous thermal safety monitoring paired with real-time State-of-Charge (SoC) tracking.'
		],
		stack: ['Embedded C', 'BMS', 'Thermal & Current Sensors', 'UART / SPI / I2C', 'EV Powertrain'],
		specs: [
			{ label: 'Target Domain', value: 'Electric Vehicle (EV) Pack' },
			{ label: 'Core Functions', value: 'Cell Balancing & SoC Tracking' },
			{ label: 'Safety Layer', value: 'Thermal & Current Protection' },
			{ label: 'Telemetry', value: 'Real-Time Pack Monitoring' }
		],
		overview:
			'VOLTAS is an Electric Vehicle Battery Management System focused on maximizing usable pack capacity and preventing thermal runaway. It continuously samples cell voltages, pack current, and temperature nodes to coordinate balancing and protection.',
		architecture: [
			'Cell-level voltage and pack-level current sensing pipeline feeding real-time State-of-Charge (SoC) estimation.',
			'Thermal sensing array enforcing safe operating area (SOA) cutoffs and alerting on abnormal temperature gradients.',
			'Cell balancing logic designed to equalize charge across series strings and extend overall battery cycle life.'
		],
		outcomes: [
			'Delivered real-time visibility into pack SoC, thermal distribution, and cell-to-cell voltage delta.',
			'Established reliable fault-protection boundaries for over-temperature and over-current conditions.'
		],
		repoUrl: siteLinks.projects['voltas-battery-management-system']
	}
];

export const internships: ExperienceItem[] = [
	{
		role: 'Embedded & IoT Engineering Intern',
		company: 'Vei Technologies',
		period: '2025',
		focus: 'Hardware, Firmware & IoT',
		description:
			'Worked on microcontroller-based IoT nodes, sensor interfacing (SPI, I2C, UART), and embedded firmware integration for connected hardware prototypes.'
	},
	{
		role: 'Full-Stack Software Engineering Intern',
		company: 'RV Tech Learn',
		period: '2025',
		focus: 'Web & Backend Systems',
		description:
			'Built end-to-end web application features, database integrations (SQL/Firebase), and responsive UI workflows—bridging cloud software with hardware telemetry.'
	}
];

export const education: EducationItem[] = [
	{
		institution: 'Sri Eshwar College of Engineering',
		degree: 'B.E. — Electrical and Electronics Engineering (EEE)',
		period: '2023 – 2027',
		score: 'CGPA: 6.67 (7th Sem)'
	},
	{
		institution: 'P.A Polytechnic College',
		degree: 'Diploma in Engineering',
		period: '2021 – 2024',
		score: '83%'
	},
	{
		institution: 'Venkitaraj Matriculation Higher Secondary School',
		degree: 'SSLC',
		period: '2020 – 2021',
		score: 'Completed'
	}
];

export const skillGroups: SkillGroup[] = [
	{
		category: 'Embedded Systems & Firmware',
		code: 'SYS-01',
		items: ['C', 'C++', 'RTOS', 'SPI', 'I2C', 'UART', 'Task Management']
	},
	{
		category: 'Microcontrollers & Hardware',
		code: 'HW-02',
		items: ['ESP32 (S3 / C3)', 'NodeMCU', 'LoRa', 'Thermal & Current Sensors', 'Motor Drivers']
	},
	{
		category: 'Powertrain & Electrical Domain',
		code: 'PWR-03',
		items: ['Motor Controllers', 'Power Electronics', 'EV Thermal Management', 'KiCad PCB Layout Design']
	},
	{
		category: 'Software Tools & OS',
		code: 'SW-04',
		items: ['Arduino IDE', 'PlatformIO', 'MATLAB / Simulink', 'KiCad', 'Linux (Ubuntu / Mint)', 'Firebase', 'Blynk', 'SQL']
	}
];

export const recognitions: RecognitionItem[] = [
	{
		title: 'TN-IMPACT 2026',
		issuer: 'Dassault Systèmes · TANCAM · TIDCO',
		year: '2026',
		type: 'Hackathon',
		detail:
			'Selected for the state-level electrical and electronic innovation hackathon organized by Dassault Systèmes in collaboration with TANCAM and TIDCO.'
	},
	{
		title: 'Simulink Onramp',
		issuer: 'MathWorks',
		year: 'Certified',
		type: 'Certification',
		detail: 'Model-based design, system simulation, and dynamic control modeling in Simulink.'
	},
	{
		title: 'MATLAB Onramp',
		issuer: 'MathWorks',
		year: 'Certified',
		type: 'Certification',
		detail: 'Numerical computing, signal analysis, and engineering scripting fundamentals in MATLAB.'
	}
];
