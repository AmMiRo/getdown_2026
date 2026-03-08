apps = frontend

format: ## make format on all apps
	@for app in $(apps); do \
		cd $$app; \
		make format; \
		cd ..; \
	done
