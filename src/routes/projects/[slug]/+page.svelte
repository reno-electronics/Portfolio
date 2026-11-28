<script lang="ts">
	import { profile } from '$lib/data/portfolio';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const project = $derived(data.project);
</script>

<svelte:head>
	<title>{project.title} — {profile.name}</title>
	<meta name="description" content={project.summary} />
</svelte:head>

<article class="case-study">
	<div class="container">
		<a href="/#projects" class="back-link mono">← Back to Projects</a>

		<header class="case-header">
			<div class="case-meta mono">
				<span class="case-domain">{project.domain}</span>
				<span aria-hidden="true">·</span>
				<span class="case-year">{project.year}</span>
			</div>

			<h1 class="case-title">{project.title}</h1>
			<p class="case-subtitle">{project.subtitle}</p>

			<div class="case-stack">
				{#each project.stack as tech}
					<span class="pill">{tech}</span>
				{/each}
			</div>
		</header>

		<section class="specs-grid" aria-label="Technical specifications">
			{#each project.specs as spec}
				<div class="spec-card">
					<span class="spec-label mono">{spec.label}</span>
					<span class="spec-value">{spec.value}</span>
				</div>
			{/each}
		</section>

		<div class="case-body">
			<section class="case-section">
				<h2 class="case-heading">Overview</h2>
				<p class="case-text">{project.overview}</p>
			</section>

			<section class="case-section">
				<h2 class="case-heading">System Architecture</h2>
				<ul class="case-list">
					{#each project.architecture as item}
						<li>{item}</li>
					{/each}
				</ul>
			</section>

			<section class="case-section">
				<h2 class="case-heading">Key Outcomes</h2>
				<ul class="case-list">
					{#each project.outcomes as outcome}
						<li>{outcome}</li>
					{/each}
				</ul>
			</section>
		</div>

		<footer class="case-footer">
			<a href={project.repoUrl} class="btn-repo mono" target="_blank" rel="noreferrer">
				View Repository ↗
			</a>
			<a href="/#contact" class="btn-contact mono">Discuss this project →</a>
		</footer>
	</div>
</article>

<style>
	.case-study {
		padding: 3.5rem 0 5rem;
	}

	.back-link {
		display: inline-block;
		font-size: 0.82rem;
		color: var(--text-secondary);
		margin-bottom: 2rem;
		transition: color var(--transition-fast);
	}

	.back-link:hover {
		color: var(--accent-cyan);
	}

	.case-header {
		margin-bottom: 2.5rem;
	}

	.case-meta {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.8rem;
		color: var(--text-muted);
		margin-bottom: 0.85rem;
	}

	.case-domain {
		color: var(--accent-emerald);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.case-title {
		font-size: clamp(1.9rem, 4vw, 2.75rem);
		line-height: 1.15;
		margin-bottom: 0.65rem;
	}

	.case-subtitle {
		font-size: 1.1rem;
		color: var(--accent-cyan);
		margin-bottom: 1.25rem;
	}

	.case-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.specs-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		margin-bottom: 3rem;
	}

	.spec-card {
		padding: 1.15rem 1.25rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.spec-label {
		font-size: 0.72rem;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.spec-value {
		font-size: 0.96rem;
		color: var(--text-primary);
		font-weight: 500;
	}

	.case-body {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
		max-width: 72ch;
	}

	.case-heading {
		font-size: 1.25rem;
		margin-bottom: 0.75rem;
	}

	.case-text {
		color: var(--text-secondary);
		line-height: 1.75;
	}

	.case-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.case-list li {
		position: relative;
		padding-left: 1.25rem;
		color: var(--text-secondary);
		line-height: 1.65;
	}

	.case-list li::before {
		content: '›';
		position: absolute;
		left: 0;
		color: var(--accent-cyan);
		font-family: var(--font-mono);
	}

	.case-footer {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: 3.5rem;
		padding-top: 2rem;
		border-top: 1px solid var(--border-subtle);
	}

	.btn-repo,
	.btn-contact {
		padding: 0.65rem 1.15rem;
		font-size: 0.82rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		transition:
			border-color var(--transition-fast),
			color var(--transition-fast),
			background-color var(--transition-fast);
	}

	.btn-repo {
		background: var(--accent-cyan-dim);
		border-color: var(--border-accent);
		color: var(--accent-cyan);
	}

	.btn-repo:hover {
		background: rgba(34, 211, 238, 0.18);
	}

	.btn-contact {
		background: var(--bg-surface);
		color: var(--text-primary);
	}

	.btn-contact:hover {
		border-color: var(--border-hover);
	}

	@media (max-width: 640px) {
		.specs-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
