import {Link, usePage} from '@inertiajs/react';

export default function Nav() {
    const { auth } = usePage().props as any;
  return (
    <div className='py-2 bg-white border-b shadow-md'>
        <div className="max-w-7xl mx-auto.px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <Link href="/" className='text-2xl font-black text-indigo-600'>
                        MyAPP
                    </Link>
                </div>
                <div className="flex items-center space-x-4">
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border rounded-md hover:bg-indigo-700"
                        >
                            Tableau de bord
                        </Link>
                    ) : (
                       <div className="flex items-center gap-4">
                            <Link href={route('login')} className="text-gray-600 hover:text-gray-900">
                                Connexion
                            </Link>

                            <Link href={route('register')} className="inline-flex items-center px-4 text-sm font-medium bg-indigo-600 border rounded-md text-write hover:bg-indigo-700">
                                Inscription
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>

    </div>
  )
}

