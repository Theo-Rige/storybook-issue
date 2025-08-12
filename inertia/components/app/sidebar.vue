<script lang="ts" setup>
import {
    PhPawPrint,
    PhCirclesFour,
    PhHandHeart,
    PhHourglassMedium,
    PhUsers,
    PhBooks,
    PhGearSix,
    PhUserCircle,
    PhPower,
} from '@phosphor-icons/vue'
import { Link } from '@inertiajs/vue3'

// @todo: add tuyau package to get typesafe links
const links = [
    { href: '/', label: 'Accueil', icon: PhCirclesFour },
    { href: '/animals', label: 'Animaux', icon: PhPawPrint },
    { href: '/families', label: 'Familles', icon: PhHandHeart },
    { href: '/procedures', label: 'Démarches', icon: PhHourglassMedium },
    { href: '/volunteers', label: 'Bénevoles', icon: PhUsers },
    { href: '/archives', label: 'Archives', icon: PhBooks },
    { href: '/management', label: 'Gestion', icon: PhGearSix },
    { href: '/account', label: 'Compte', icon: PhUserCircle },
    { href: '/logout', label: 'Déconnexion', icon: PhPower },
]
</script>

<template>
    <div class="sidebar">
        <div class="logo">
            <div class="logo__icon">
                <PhPawPrint />
            </div>
            <span class="logo__name"
                >Une Patte<br />
                Dans la Main</span
            >
        </div>
        <div class="user">
            <span class="user__name">Malvyna</span>
            <span class="user__position">Vice-présidente</span>
        </div>
        <template v-for="link in links" :key="link.href">
            <hr v-if="link.href === '/account'" />
            <Link :class="`link--${link.href.replace('/', '')}`" :href="link.href" class="link">
                <component :is="link.icon" :size="24" />
                {{ link.label }}
            </Link>
        </template>
    </div>
</template>

<style lang="scss" scoped>
.sidebar {
    width: 240px;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 24px;
    border-right: 1px solid var(--border-secondary);
    background-color: var(--bg-secondary);

    .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-secondary);

        &__icon {
            color: var(--foreground-solid-primary);
            padding: 8px;
            border-radius: var(--radius);
            background: var(--background-brand-solid);

            svg {
                width: 24px;
                height: 24px;
            }
        }

        &__name {
            color: var(--text-brand-tertiary);
            font-weight: bold;
        }
    }

    .user {
        display: flex;
        flex-direction: column;
        gap: 4px;

        &__name {
            margin: 0 12px;
            color: var(--text-brand-primary);
            font-weight: bold;
        }

        &__position {
            margin: 0 12px;
            color: var(--text-brand-tertiary);
            font-size: 0.875rem;
        }

        &::after {
            content: '';
            width: 100%;
            height: 1px;
            margin-top: 12px;
            background: var(--border-secondary);
        }
    }

    .link {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        color: var(--text-primary);
        font-weight: 500;
        text-decoration: none;
        text-align: left;
        border-radius: var(--radius);
        transition:
            background 0.2s ease-in-out,
            color 0.2s ease-in-out;

        svg {
            color: var(--foreground-tertiary);
            transition: color 0.2s ease-in-out;
        }

        &:hover {
            background: var(--background-brand-primary);
        }

        &--archives {
            margin-top: auto;
        }

        &--logout:hover {
            color: var(--text-error-primary);
            background: var(--background-error-primary);

            svg {
                color: var(--foreground-error-primary);
            }
        }
    }

    hr {
        width: 100%;
        height: 1px;
        margin: 0;
        border: none;
        background: var(--border-secondary);
    }
}

body.sb-show-main .sidebar .link:first-of-type {
    font-weight: bold;
    background: var(--background-brand-secondary);

    svg {
        color: var(--foreground-primary);
    }
}
</style>
