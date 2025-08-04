import React from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';

const CookiePolicy = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <SectionTitle heading="Cookie Policy" subheading="How we use cookies on our website" />
            
            <div className="max-w-4xl mx-auto space-y-6 text-gray-600">
                <section>
                    <h2 className="text-xl font-semibold mb-3">1. What Are Cookies</h2>
                    <p>Cookies are small text files that are placed on your computer or mobile device when you visit our website. They help us make the site work better for you.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">2. How We Use Cookies</h2>
                    <p>We use cookies to:</p>
                    <ul className="list-disc ml-6 mt-2 space-y-2">
                        <li>Remember your preferences and settings</li>
                        <li>Keep you signed in to your account</li>
                        <li>Understand how you use our website</li>
                        <li>Improve our services based on your behavior</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">3. Types of Cookies We Use</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-medium">Essential Cookies:</h3>
                            <p>Required for the website to function properly. These cannot be disabled.</p>
                        </div>
                        <div>
                            <h3 className="font-medium">Functional Cookies:</h3>
                            <p>Help us remember your preferences and personalize your experience.</p>
                        </div>
                        <div>
                            <h3 className="font-medium">Analytics Cookies:</h3>
                            <p>Help us understand how visitors interact with our website.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">4. Managing Cookies</h2>
                    <p>You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">5. Updates to This Policy</h2>
                    <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>
                </section>

                <section className="bg-gray-50 p-4 rounded-lg mt-8">
                    <h2 className="text-xl font-semibold mb-3">Questions?</h2>
                    <p>If you have any questions about our Cookie Policy, please contact us through our support channels.</p>
                </section>
            </div>
        </div>
    );
};

export default CookiePolicy;
