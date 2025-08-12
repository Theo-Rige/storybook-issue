<script lang="ts" setup>
import { computed } from 'vue'
import { formatBytes } from '@zag-js/i18n-utils'
import {
    FileUploadContext,
    FileUploadDropzone,
    FileUploadHiddenInput,
    FileUploadItem,
    FileUploadItemDeleteTrigger,
    FileUploadItemGroup,
    FileUploadItemName,
    FileUploadItemPreview,
    FileUploadItemPreviewImage,
    FileUploadItemSizeText,
    FileUploadLabel,
    FileUploadRoot,
    FileUploadTrigger,
} from '@ark-ui/vue/file-upload'
import { PhCloudArrowUp, PhX } from '@phosphor-icons/vue'
import Field from './index.vue'
import Button from '~/components/app/button.vue'

const {
    label = 'Choisissez un fichier ou glissez-déposez-le ici',
    maxFiles,
    maxFileSize,
    minFileSize,
    accept,
} = defineProps<{
    label?: string
    maxFiles?: number
    maxFileSize?: number
    minFileSize?: number
    accept?: string
    helpMessage?: string
    errorMessage?: string
}>()

const rules = computed(() => {
    if (
        maxFiles === undefined &&
        accept === undefined &&
        maxFileSize === undefined &&
        minFileSize === undefined
    ) {
        return
    }

    const parts: string[] = []

    if (maxFiles !== undefined) {
        parts.push(`${maxFiles} fichiers`)
    } else if (accept !== undefined) {
        parts.push(`Fichiers ${accept}`)
    }

    if (accept !== undefined && maxFiles !== undefined) {
        parts[0] += ` ${accept}`
    }

    if (maxFileSize !== undefined && minFileSize !== undefined) {
        parts.push(
            `entre ${formatBytes(maxFileSize, 'FR-fr')} et ${formatBytes(minFileSize, 'FR-fr')}`
        )
    } else if (maxFileSize !== undefined) {
        parts.push(`jusqu'à ${formatBytes(maxFileSize, 'FR-fr')}`)
    } else if (minFileSize !== undefined) {
        parts.push(`à partir de ${formatBytes(minFileSize, 'FR-fr')}`)
    }

    return parts.join(', ')
})
</script>

<template>
    <Field :errorMessage :helpMessage>
        <FileUploadRoot :accept :maxFileSize :maxFiles :minFileSize>
            <FileUploadDropzone>
                <PhCloudArrowUp :size="32" data-part="dropzone-icon" />
                <FileUploadLabel>
                    {{ label }}
                    <div v-if="rules" data-part="rules">{{ rules }}</div>
                </FileUploadLabel>
                <FileUploadTrigger asChild>
                    <Button variant="secondary">Parcourez vos fichiers</Button>
                </FileUploadTrigger>
            </FileUploadDropzone>
            <FileUploadItemGroup>
                <FileUploadContext v-slot="{ acceptedFiles }">
                    <TransitionGroup name="accepted-files">
                        <FileUploadItem v-for="file in acceptedFiles" :key="file.name" :file>
                            <FileUploadItemPreview type="image/*">
                                <FileUploadItemPreviewImage />
                            </FileUploadItemPreview>
                            <FileUploadItemPreview type="application/pdf">
                                <svg
                                    fill="none"
                                    height="32"
                                    viewBox="0 0 40 40"
                                    width="32"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M7.75 4A3.25 3.25 0 0 1 11 .75h16c.121 0 .238.048.323.134l10.793 10.793a.46.46 0 0 1 .134.323v24A3.25 3.25 0 0 1 35 39.25H11A3.25 3.25 0 0 1 7.75 36z"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                    />
                                    <path
                                        d="M27 .5V8a4 4 0 0 0 4 4h7.5"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                    />
                                    <rect
                                        fill="#D92D20"
                                        height="16"
                                        rx="2"
                                        width="26"
                                        x="1"
                                        y="18"
                                    />
                                    <path
                                        d="M4.832 30v-7.273h2.87q.826 0 1.41.316.582.314.887.87.31.555.31 1.279t-.313 1.278q-.313.555-.906.863-.59.309-1.427.309h-1.83V26.41h1.581q.444 0 .732-.153.29-.156.433-.43.145-.276.145-.635 0-.363-.145-.632a.97.97 0 0 0-.433-.423q-.291-.153-.74-.153H6.37V30zm9.053 0h-2.578v-7.273h2.6q1.095 0 1.889.437.791.433 1.218 1.246.43.814.43 1.947 0 1.136-.43 1.953a2.95 2.95 0 0 1-1.226 1.253q-.795.437-1.903.437m-1.04-1.317h.976q.682 0 1.147-.242.47-.244.703-.756.238-.516.238-1.328 0-.807-.238-1.318a1.54 1.54 0 0 0-.7-.753q-.465-.24-1.146-.241h-.98zM18.582 30v-7.273h4.816v1.268H20.12v1.733h2.958v1.268H20.12V30z"
                                        fill="#fff"
                                    />
                                </svg>
                            </FileUploadItemPreview>
                            <FileUploadItemPreview data-file-type="file" type=".*">
                                <svg
                                    fill="none"
                                    height="40"
                                    width="40"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M4.75 4A3.25 3.25 0 0 1 8 .75h16c.121 0 .238.048.323.134l10.793 10.793a.46.46 0 0 1 .134.323v24A3.25 3.25 0 0 1 32 39.25H8A3.25 3.25 0 0 1 4.75 36z"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                    />
                                    <path
                                        d="M24 .5V8a4 4 0 0 0 4 4h7.5"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                    />
                                </svg>
                            </FileUploadItemPreview>
                            <FileUploadItemName />
                            <FileUploadItemSizeText>
                                {{ formatBytes(file.size, 'FR-fr') }}
                            </FileUploadItemSizeText>
                            <FileUploadItemDeleteTrigger>
                                <PhX />
                            </FileUploadItemDeleteTrigger>
                        </FileUploadItem>
                    </TransitionGroup>
                </FileUploadContext>
            </FileUploadItemGroup>
            <FileUploadHiddenInput />
        </FileUploadRoot>
    </Field>
</template>

<style lang="scss" scoped>
[data-scope='file-upload'][data-part='root'] {
    [data-part='dropzone'] {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 40px 24px;
        border-radius: var(--radius-lg);
        border: 1px dashed var(--border-secondary);
        background: transparent;
        transition: background 0.2s ease-in-out;

        [data-part='dropzone-icon'] {
            color: var(--foreground-secondary);
        }

        [data-part='label'] {
            color: var(--text-primary);
            font-size: 1rem;
            font-weight: 500;
            line-height: 1.5;
            text-align: center;

            [data-part='rules'] {
                font-size: 0.875rem;
                color: var(--text-tertiary);
            }
        }

        &[data-dragging] {
            background: var(--background-secondary);
        }
    }

    [data-part='item-group'] {
        position: relative;

        [data-part='item'] {
            display: grid;
            grid-template-columns: auto 1fr auto;
            grid-template-rows: auto 1fr;
            column-gap: 12px;
            row-gap: 4px;
            margin-top: 12px;
            padding: 8px 8px 12px 8px;
            border: 1px solid var(--border-secondary);
            border-radius: var(--radius-lg);

            [data-part='item-preview'] {
                grid-row: span 2;
                align-self: center;
                margin-top: 4px;

                [data-part='item-preview-image'] {
                    width: 64px;
                    height: 64px;
                    overflow: hidden;
                    object-fit: cover;
                    margin-left: 4px;
                    border-radius: var(--radius);
                    background: var(--background-brand-secondary);
                }

                svg {
                    color: var(--border-primary);
                }

                & + [data-part='item-preview'][data-file-type='file'] {
                    display: none;
                }
            }

            [data-part='item-name'] {
                align-self: end;
                font-weight: 600;
            }

            [data-part='item-size-text'] {
                order: 1;
                font-size: 0.875rem;
                color: var(--text-brand-secondary);
            }

            [data-part='item-delete-trigger'] {
                align-self: start;
                padding: 4px;
                border: unset;
                border-radius: var(--radius);
                background: unset;
                transition: background 0.2s ease-in-out;

                &:hover {
                    cursor: pointer;
                    background: var(--background-tertiary);
                }
            }
        }

        .accepted-files-move,
        .accepted-files-enter-active,
        .accepted-files-leave-active {
            transition: all 0.2s ease-in-out;
        }

        .accepted-files-enter-from,
        .accepted-files-leave-to {
            opacity: 0;
            transform: translateX(24px);
        }

        .accepted-files-leave-active {
            position: absolute;
            left: 0;
            right: 0;
        }
    }
}
</style>
