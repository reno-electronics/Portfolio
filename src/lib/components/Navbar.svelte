<script lang="ts">
	let menuOpen = $state(false);

	const navItems = [
		{ label: 'Projects', href: '/#projects' },
		{ label: 'Experience', href: '/#experience' },
		{ label: 'Skills', href: '/#skills' },
		{ label: 'Education', href: '/#education' },
		{ label: 'Contact', href: '/#contact' }
	];

	function closeMenu() {
		menuOpen = false;
	}
</script>

<header class="navbar">
	<div class="container nav-inner">
		<a href="/" class="brand" onclick={closeMenu}>
			<span class="brand-dot" aria-hidden="true"></span>
			<span class="brand-text mono">MITHUN.S</span>
		</a>

		<nav class="nav-links" aria-label="Primary navigation">
			{#each navItems as item}
				<a href={item.href} class="nav-link">{item.label}</a>
			{/each}
			<a
				href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
				class="nav-resume mono"
				target="_blank"
				rel="noopener noreferrer"
			>
				Resume ↗
			</a>
		</nav>

		<button
			type="button"
			class="menu-toggle"
			aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="mono">{menuOpen ? '[×]' : '[≡]'}</span>
		</button>
	</div>

	{#if menuOpen}
		<nav class="mobile-nav" aria-label="Mobile navigation">
			<div class="container mobile-nav-inner">
				{#each navItems as item}
					<a href={item.href} class="mobile-link" onclick={closeMenu}>{item.label}</a>
				{/each}
				<a
					href="https://docs.google.com/document/d/12OBFHEIHAwyw6vqtuHfvzZGIkkk7dktX/preview"
					class="mobile-link mono"
					target="_blank"
					rel="noopener noreferrer"
					onclick={closeMenu}
				>
					Resume ↗
				</a>
			</div>
		</nav>
	{/if}
</header>

<style>
	.navbar {
		position: sticky;
		top: 0;
		z-index: 50;
		background: var(--bg-glass);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border-subtle);
	}

	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.9rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--text-primary);
	}

	.brand-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--accent-cyan);
		box-shadow: 0 0 10px var(--accent-cyan);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 1.75rem;
	}

	.nav-link {
		font-size: 0.9rem;
		color: var(--text-secondary);
		transition: color var(--transition-fast);
	}

	.nav-link:hover {
		color: var(--text-primary);
	}

	.nav-resume {
		font-size: 0.8rem;
		color: var(--accent-cyan);
		padding: 0.35rem 0.75rem;
		border: 1px solid var(--border-accent);
		border-radius: var(--radius-sm);
		background: var(--accent-cyan-dim);
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.nav-resume:hover {
		background: rgba(34, 211, 238, 0.18);
		border-color: var(--accent-cyan);
	}

	.menu-toggle {
		display: none;
		background: transparent;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		padding: 0.35rem 0.6rem;
		font-size: 0.85rem;
	}

	.mobile-nav {
		border-top: 1px solid var(--border-subtle);
		background: var(--bg-surface);
	}

	.mobile-nav-inner {
		display: flex;
		flex-direction: column;
		padding-top: 0.75rem;
		padding-bottom: 1rem;
		gap: 0.25rem;
	}

	.mobile-link {
		padding: 0.65rem 0;
		color: var(--text-secondary);
		border-bottom: 1px solid var(--border-subtle);
		font-size: 0.95rem;
	}

	.mobile-link:last-child {
		border-bottom: none;
		color: var(--accent-cyan);
	}

	@media (max-width: 720px) {
		.nav-links {
			display: none;
		}

		.menu-toggle {
			display: inline-flex;
			align-items: center;
		}
	}
</style>
