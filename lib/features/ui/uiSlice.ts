import { createSlice } from '@reduxjs/toolkit'

export interface UIState {
    isMobileMenuOpen: boolean
    bookingUrl: string
    portfolioUrl: string
}

const initialState: UIState = {
    isMobileMenuOpen: false,
    bookingUrl: "https://linkin.bio/netlivy",
    portfolioUrl: "https://linkin.bio/netlivy",
}

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleMobileMenu: (state) => {
            state.isMobileMenuOpen = !state.isMobileMenuOpen
        },
        closeMobileMenu: (state) => {
            state.isMobileMenuOpen = false
        },
        openMobileMenu: (state) => {
            state.isMobileMenuOpen = true
        },
    },
})

export const { toggleMobileMenu, closeMobileMenu, openMobileMenu } = uiSlice.actions

export default uiSlice.reducer
