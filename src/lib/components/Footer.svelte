<script lang="ts">
	import { profile } from '$lib/data/portfolio';
</script>

<footer class="footer">
	<div class="container footer-inner">
		<div class="footer-left">
			<span class="mono footer-name">{profile.name}</span>
			<span class="footer-sep" aria-hidden="true">·</span>
			<span class="footer-loc">{profile.location}</span>
		</div>
		<a href="/#top" class="footer-top mono">Back to top ↑</a>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--border-subtle);
		padding: 2rem 0;
		background: var(--bg-primary);
	}

	.footer-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.footer-left {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.85rem;
		color: var(--text-muted);
	}

	.footer-name {
		color: var(--text-secondary);
	}

	.footer-top {
		font-size: 0.8rem;
		color: var(--text-secondary);
		transition: color var(--transition-fast);
	}

	.footer-top:hover {
		color: var(--accent-cyan);
	}
</style>
