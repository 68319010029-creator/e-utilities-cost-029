import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './assets/main.css';

async function bootstrap() {
	const app = createApp(App);
	const pinia = createPinia();
	app.use(pinia);

	// Try to refresh access token from refresh cookie on startup
	try {
		const { useAuthStore } = await import('./stores/auth');
		const auth = useAuthStore(pinia);
		await auth.refreshAccessToken().catch(() => {});
	} catch (e) {
		// ignore
	}

	app.use(router);
	app.mount('#app');
}

bootstrap();
