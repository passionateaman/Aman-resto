'use client'

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const CustomerHeader = (props) => {
    const [user, setUser] = useState(undefined)
    const [cartItem, setCartItem] = useState([])
    const [cartNumber, setCartNumber] = useState(0)
    const router = useRouter()

    // Load localStorage data safely on client side
    useEffect(() => {
        if (typeof window !== "undefined") {
            const userStorage = localStorage.getItem('user')
            const cartStorage = localStorage.getItem('cart')

            if (userStorage) {
                setUser(JSON.parse(userStorage))
            }

            if (cartStorage) {
                const cartData = JSON.parse(cartStorage)
                setCartItem(cartData)
                setCartNumber(cartData.length)
            }
        }
    }, [])

    // Add to cart logic
    useEffect(() => {
        if (props.cartData && typeof window !== "undefined") {
            if (cartItem.length > 0) {
                if (cartItem[0].resto_id !== props.cartData.resto_id) {
                    const newCart = [props.cartData]
                    localStorage.setItem('cart', JSON.stringify(newCart))
                    setCartItem(newCart)
                    setCartNumber(1)
                } else {
                    const newCart = [...cartItem, props.cartData]
                    localStorage.setItem('cart', JSON.stringify(newCart))
                    setCartItem(newCart)
                    setCartNumber(newCart.length)
                }
            } else {
                const newCart = [props.cartData]
                localStorage.setItem('cart', JSON.stringify(newCart))
                setCartItem(newCart)
                setCartNumber(1)
            }
        }
    }, [props.cartData])

    // Remove item from cart logic
    useEffect(() => {
        if (props.removeCartData && cartItem.length > 0 && typeof window !== "undefined") {
            const updatedCart = cartItem.filter(item => item._id !== props.removeCartData)
            if (updatedCart.length > 0) {
                localStorage.setItem('cart', JSON.stringify(updatedCart))
                setCartItem(updatedCart)
                setCartNumber(updatedCart.length)
            } else {
                localStorage.removeItem('cart')
                setCartItem([])
                setCartNumber(0)
            }
        }
    }, [props.removeCartData])

    const logout = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem('user')
            router.push('/user-auth')
        }
    }

    return (
        <div className="header-wrapper">
            <div className="logo">
                <img
                    style={{ width: 100 }}
                    src="https://s.tmimgcdn.com/scr/1200x627/242400/food-delivery-custom-design-logo-template_242462-original.png"
                    alt="logo"
                />
            </div>
            <ul>
                <li><Link href="/">Home</Link></li>

                {user ? (
                    <>
                        <li><Link href="/myprofile">{user?.name}</Link></li>
                        <li><button onClick={logout}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link href="/">Login</Link></li>
                        <li><Link href="/user-auth">SignUp</Link></li>
                    </>
                )}

                <li>
                    <Link href={cartNumber > 0 ? "/cart" : "#"}>
                        Cart({cartNumber})
                    </Link>
                </li>
                <li><Link href="/">Add Restaurant</Link></li>
                <li><Link href="/deliverypartner">Delivery Partner</Link></li>
            </ul>
        </div>
    )
}

export default CustomerHeader
