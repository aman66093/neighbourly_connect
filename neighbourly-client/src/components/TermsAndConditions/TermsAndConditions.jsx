import React from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const TermsAndConditions = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <SectionTitle heading="Terms and Conditions" subheading="Please read these terms carefully" />
            
            <div className="max-w-4xl mx-auto space-y-6 text-gray-600">
                <section>
                    <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
                    <p>By accessing and using NeighbourlyConnect, you agree to be bound by these Terms and Conditions.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">2. User Registration</h2>
                    <p>Users must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">3. Services</h2>
                    <p>NeighbourlyConnect provides a platform connecting residents with local service providers. We do not directly provide any services and are not responsible for the quality of services provided by workers.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">4. User Conduct</h2>
                    <p>Users must interact respectfully and professionally. Any form of harassment, discrimination, or inappropriate behavior will not be tolerated.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">5. Privacy</h2>
                    <p>Your use of NeighbourlyConnect is also governed by our Privacy Policy. Please review it to understand how we collect and use your information.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">6. Modification of Terms</h2>
                    <p>We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the modified terms.</p>
                </section>
            </div>
        </div>
    );
};

export default TermsAndConditions;
