<script lang="ts">
	import {
		profile,
		projects,
		internships,
		education,
		skillGroups,
		recognitions
	} from '$lib/data/portfolio';

	let copied = $state(false);
	let copyTimeout: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			copied = true;
			clearTimeout(copyTimeout);
			copyTimeout = setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			// Fallback if clipboard API is unavailable
			window.location.href = `mailto:${profile.email}`;
		}
	}
</script>

<svelte:head>
	<title>{profile.name} — {profile.role}</title>
	<meta name="description" content={profile.tagline} />
</svelte:head>

<!-- Hero -->
<section class="hero">
	<div class="container hero-inner">
		<div class="hero-kicker mono">
			<span class="kicker-line" aria-hidden="true"></span>
			<span>{profile.role}</span>
		</div>

		<h1 class="hero-title">{profile.name}</h1>

		<p class="hero-tagline">{profile.tagline}</p>
		<p class="hero-bio">{profile.bio}</p>

		<div class="hero-actions">
			<a href="#projects" class="btn btn-primary">View Projects</a>
			<a
				href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
				class="btn btn-secondary"
				target="_blank"
				rel="noopener noreferrer"
			>
				View Resume ↗
			</a>
		</div>

		<div class="hero-links mono">
			<a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
			<span class="sep" aria-hidden="true">/</span>
			<a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
			<span class="sep" aria-hidden="true">/</span>
			<a href={profile.links.coddy} target="_blank" rel="noreferrer">Coddy ↗</a>
			<span class="sep" aria-hidden="true">/</span>
			<a
				href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
				target="_blank"
				rel="noopener noreferrer">Resume ↗</a
			>
			<span class="sep" aria-hidden="true">/</span>
			<a href={`mailto:${profile.email}`}>{profile.email}</a>
		</div>
	</div>
</section>

<!-- 01 // Projects -->
<section id="projects" class="section">
	<div class="container">
		<div class="section-header">
			<span class="section-index">01 //</span>
			<h2 class="section-title">Featured Projects</h2>
		</div>

		<div class="projects-grid">
			{#each projects as project}
				<a href={`/projects/${project.slug}`} class="project-card">
					<div class="project-meta mono">
						<span class="project-domain">{project.domain}</span>
						<span class="project-year">{project.year}</span>
					</div>

					<h3 class="project-title">{project.title}</h3>
					<p class="project-subtitle">{project.subtitle}</p>
					<p class="project-summary">{project.summary}</p>

					<div class="project-stack">
						{#each project.stack as tech}
							<span class="pill">{tech}</span>
						{/each}
					</div>

					<div class="project-cta mono">
						<span>Read case study</span>
						<span class="arrow" aria-hidden="true">→</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- 02 // Experience -->
<section id="experience" class="section">
	<div class="container">
		<div class="section-header">
			<span class="section-index">02 //</span>
			<h2 class="section-title">Experience</h2>
		</div>

		<div class="timeline">
			{#each internships as item}
				<article class="timeline-item">
					<div class="timeline-left mono">
						<span class="timeline-period">{item.period}</span>
						<span class="timeline-focus">{item.focus}</span>
					</div>
					<div class="timeline-right">
						<h3 class="timeline-role">{item.role}</h3>
						<p class="timeline-company">{item.company}</p>
						<p class="timeline-desc">{item.description}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- 03 // Technical Skills -->
<section id="skills" class="section">
	<div class="container">
		<div class="section-header">
			<span class="section-index">03 //</span>
			<h2 class="section-title">Technical Skills</h2>
		</div>

		<div class="skills-grid">
			{#each skillGroups as group}
				<div class="skill-card">
					<div class="skill-card-head">
						<span class="skill-code mono">{group.code}</span>
						<h3 class="skill-cat">{group.category}</h3>
					</div>
					<div class="skill-items">
						{#each group.items as skill}
							<span class="pill">{skill}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 04 // Education & Recognition -->
<section id="education" class="section">
	<div class="container">
		<div class="section-header">
			<span class="section-index">04 //</span>
			<h2 class="section-title">Education & Recognition</h2>
		</div>

		<div class="edu-rec-grid">
			<div class="edu-column">
				<h3 class="subsection-label mono">EDUCATION</h3>
				<div class="edu-list">
					{#each education as edu}
						<div class="edu-item">
							<div class="edu-top">
								<h4 class="edu-inst">{edu.institution}</h4>
								<span class="edu-period mono">{edu.period}</span>
							</div>
							<p class="edu-degree">{edu.degree}</p>
							<span class="edu-score mono">{edu.score}</span>
						</div>
					{/each}
				</div>
			</div>

			<div class="rec-column">
				<h3 class="subsection-label mono">HACKATHONS & CERTIFICATIONS</h3>
				<div class="rec-list">
					{#each recognitions as rec}
						<div class="rec-item">
							<div class="rec-top">
								<span class="rec-type mono" class:is-hackathon={rec.type === 'Hackathon'}>
									{rec.type}
								</span>
								<span class="rec-year mono">{rec.year}</span>
							</div>
							<h4 class="rec-title">{rec.title}</h4>
							<p class="rec-issuer">{rec.issuer}</p>
							<p class="rec-detail">{rec.detail}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- 05 // Contact -->
<section id="contact" class="section">
	<div class="container">
		<div class="section-header">
			<span class="section-index">05 //</span>
			<h2 class="section-title">Contact</h2>
		</div>

		<div class="contact-box">
			<div class="contact-copy">
				<h3 class="contact-heading">Let’s build reliable hardware &amp; software.</h3>
				<p class="contact-sub">
					Open to embedded systems, EV powertrain, IoT engineering roles, and hardware-software
					collaborations.
				</p>
			</div>

			<div class="contact-actions">
				<button type="button" class="btn btn-primary" onclick={copyEmail}>
					{copied ? 'Email Copied ✓' : `Copy ${profile.email}`}
				</button>
				<a href={`mailto:${profile.email}`} class="btn btn-secondary">Send Email ↗</a>
				<a
					href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
					class="btn btn-secondary"
					target="_blank"
					rel="noopener noreferrer"
				>
					View Resume ↗
				</a>
			</div>

			<div class="contact-socials mono">
				<a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
				<a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
				<a href={profile.links.coddy} target="_blank" rel="noreferrer">Coddy ↗</a>
				<a
					href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
					target="_blank"
					rel="noopener noreferrer">Resume ↗</a
				>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hero */
	.hero {
		padding: 5.5rem 0 4.5rem;
	}

	.hero-inner {
		max-width: 780px;
		margin: 0;
	}

	.hero-kicker {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.82rem;
		color: var(--accent-cyan);
		letter-spacing: 0.05em;
		text-transform: uppercase;
		margin-bottom: 1.25rem;
	}

	.kicker-line {
		width: 24px;
		height: 1px;
		background: var(--accent-cyan);
	}

	.hero-title {
		font-size: clamp(2.5rem, 6vw, 4rem);
		line-height: 1.08;
		font-weight: 700;
		margin-bottom: 1.25rem;
	}

	.hero-tagline {
		font-size: clamp(1.1rem, 2.2vw, 1.35rem);
		color: var(--text-primary);
		line-height: 1.45;
		margin-bottom: 1rem;
		max-width: 68ch;
	}

	.hero-bio {
		font-size: 0.98rem;
		color: var(--text-secondary);
		line-height: 1.7;
		margin-bottom: 2rem;
		max-width: 64ch;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.85rem;
		margin-bottom: 2.25rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.7rem 1.25rem;
		font-size: 0.9rem;
		font-weight: 500;
		border-radius: var(--radius-sm);
		border: 1px solid transparent;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast),
			transform var(--transition-fast);
	}

	.btn:hover {
		transform: translateY(-1px);
	}

	.btn-primary {
		background: var(--accent-cyan);
		color: #ffffff;
		font-weight: 600;
	}

	.btn-primary:hover {
		background: #0e7490;
	}

	.btn-secondary {
		background: var(--bg-surface);
		color: var(--text-primary);
		border-color: var(--border-subtle);
	}

	.btn-secondary:hover {
		border-color: var(--border-hover);
		background: var(--bg-elevated);
	}

	.hero-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
		font-size: 0.82rem;
		color: var(--text-secondary);
	}

	.hero-links a {
		transition: color var(--transition-fast);
	}

	.hero-links a:hover {
		color: var(--accent-cyan);
	}

	.hero-links .sep {
		color: var(--text-muted);
	}

	/* Projects */
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}

	.project-card {
		display: flex;
		flex-direction: column;
		padding: 1.75rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		transition:
			border-color var(--transition-smooth),
			background-color var(--transition-smooth),
			transform var(--transition-smooth);
	}

	.project-card:hover {
		border-color: var(--border-accent);
		background: var(--bg-elevated);
		transform: translateY(-2px);
	}

	.project-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.75rem;
		margin-bottom: 1rem;
	}

	.project-domain {
		color: var(--accent-emerald);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.project-year {
		color: var(--text-muted);
	}

	.project-title {
		font-size: 1.25rem;
		margin-bottom: 0.35rem;
	}

	.project-subtitle {
		font-size: 0.9rem;
		color: var(--accent-cyan);
		margin-bottom: 0.85rem;
	}

	.project-summary {
		font-size: 0.93rem;
		color: var(--text-secondary);
		line-height: 1.65;
		margin-bottom: 1.35rem;
		flex: 1;
	}

	.project-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-bottom: 1.5rem;
	}

	.project-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.82rem;
		color: var(--text-primary);
	}

	.project-cta .arrow {
		color: var(--accent-cyan);
		transition: transform var(--transition-fast);
	}

	.project-card:hover .project-cta .arrow {
		transform: translateX(4px);
	}

	/* Experience */
	.timeline {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.timeline-item {
		display: grid;
		grid-template-columns: 220px 1fr;
		gap: 1.5rem;
		padding: 1.5rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		transition: border-color var(--transition-fast);
	}

	.timeline-item:hover {
		border-color: var(--border-hover);
	}

	.timeline-left {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.8rem;
	}

	.timeline-period {
		color: var(--accent-cyan);
	}

	.timeline-focus {
		color: var(--text-muted);
	}

	.timeline-role {
		font-size: 1.1rem;
		margin-bottom: 0.25rem;
	}

	.timeline-company {
		font-size: 0.92rem;
		color: var(--accent-emerald);
		margin-bottom: 0.65rem;
	}

	.timeline-desc {
		font-size: 0.93rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	/* Skills */
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.skill-card {
		padding: 1.5rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
	}

	.skill-card-head {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.skill-code {
		font-size: 0.72rem;
		color: var(--accent-cyan);
		padding: 0.2rem 0.45rem;
		background: var(--accent-cyan-dim);
		border: 1px solid var(--border-accent);
		border-radius: 4px;
	}

	.skill-cat {
		font-size: 1.02rem;
	}

	.skill-items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	/* Education & Recognition */
	.edu-rec-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2rem;
	}

	.subsection-label {
		font-size: 0.78rem;
		color: var(--text-muted);
		letter-spacing: 0.08em;
		margin-bottom: 1rem;
	}

	.edu-list,
	.rec-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.edu-item,
	.rec-item {
		padding: 1.25rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
	}

	.edu-top,
	.rec-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		margin-bottom: 0.35rem;
	}

	.edu-inst,
	.rec-title {
		font-size: 1rem;
		font-weight: 600;
	}

	.edu-period,
	.rec-year {
		font-size: 0.75rem;
		color: var(--text-muted);
		white-space: nowrap;
	}

	.edu-degree,
	.rec-issuer {
		font-size: 0.9rem;
		color: var(--text-secondary);
		margin-bottom: 0.4rem;
	}

	.edu-score {
		font-size: 0.78rem;
		color: var(--accent-emerald);
	}

	.rec-type {
		font-size: 0.72rem;
		color: var(--accent-cyan);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.rec-type.is-hackathon {
		color: var(--accent-emerald);
	}

	.rec-detail {
		font-size: 0.88rem;
		color: var(--text-secondary);
		line-height: 1.55;
	}

	/* Contact */
	.contact-box {
		padding: 2rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
	}

	.contact-heading {
		font-size: 1.35rem;
		margin-bottom: 0.5rem;
	}

	.contact-sub {
		color: var(--text-secondary);
		font-size: 0.95rem;
		max-width: 58ch;
		margin-bottom: 1.5rem;
	}

	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.85rem;
		margin-bottom: 1.5rem;
	}

	.contact-socials {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		font-size: 0.82rem;
		color: var(--text-secondary);
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle);
	}

	.contact-socials a {
		transition: color var(--transition-fast);
	}

	.contact-socials a:hover {
		color: var(--accent-cyan);
	}

	@media (max-width: 768px) {
		.hero {
			padding: 3.75rem 0 3rem;
		}

		.projects-grid,
		.skills-grid,
		.edu-rec-grid {
			grid-template-columns: 1fr;
		}

		.timeline-item {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}
	}
</style>
