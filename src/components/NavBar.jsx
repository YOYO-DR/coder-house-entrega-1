import { Disclosure, DisclosureButton } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import CartWidget from './CartWidget'

const navigation = [
  { name: 'Inicio', href: '#', current: true },
  { name: 'Promociones', href: '#', current: false },
  { name: 'Cupones', href: '#', current: false },
  { name: 'Tienda', href: '#', current: false },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

const NavBar = () => {
  return (
    <Disclosure
      as="nav"
      className="relative bg-blue-900 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <img
                alt="Your Company"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC1TeZqtvf1gWOrxuDuyC56KFH1Sgdc4B-Lg&s"
                className="h-8 w-auto"
              />
              <h1 className="ml-3 text-xl font-bold text-white">Mi Ecommerce</h1>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? 'bg-gray-950/50 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                      'rounded-md px-3 py-2 text-sm font-medium',
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <CartWidget />
          </div>
        </div>
      </div>
    </Disclosure>
  )
}


export default NavBar