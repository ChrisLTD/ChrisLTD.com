---
layout: post
title: Mobile nagging
categories: tech design
---

![Permissions requests and mobile version request](/blog/images/2014/03/app-nags.jpg)

As the mobile web and app ecosystems get older, they are also getting more spammy. If a mobile site has a companion app for iOS or Android, you can bet you’ll be reminded to download it every single time you visit that site. [Jeff Atwood wrote a superb rant](http://www.codinghorror.com/blog/2014/02/app-pocalypse-now.html) on just this subject:

> I’m getting pretty sick of being nagged to install your damn apps. &#91;...&#93; The more apps out there, the more the app stores are clogged with mediocre junk, the more the overall noise level keeps going up, which leads directly to this profligate nagging. Companies keep asking _how can we get people to find and install our amazing app_ instead of the one question they really should have asked.
>
> _Why the hell are we building an app in the first place?_

It’s amazing to me that we’re facing an onslaught of advertising to access a service we’re already using in a slightly different (and often inferior) way. I’m already using your product, leave me alone[^hulu]. If your app has an amazing feature I can’t access through a web browser, tell me about it once, and then leave me alone.

If you do decide to download an app, you’ll face another series of nags. The worst of which is the request for permissions. [David Smith recently tackled this subject](http://david-smith.org/blog/2014/02/28/please-dont-push-me/):

> I have just sorted through the App Store and settled on trying out your app. I open it up and you immediately ask if you can send me Push Notifications? I have no context about what these are going to be used for or why they might be useful to me.

In an era of [frequent](http://www.nytimes.com/2014/01/11/business/target-breach-affected-70-million-customers.html) [online](http://bits.blogs.nytimes.com/2012/02/12/disruptions-so-many-apologies-so-much-data-mining/) [breaches](http://securitywatch.pcmag.com/news-events/310828-livingsocial-password-breach-affects-50-million-accounts) [of](http://www.dailytech.com/Gawker+Media+Suffers+Massive+Data+Breach+Courtesy+of+Gnosis/article20384.htm) [security](http://www.nytimes.com/2013/10/04/technology/adobe-announces-security-breach.html) and [pervasive](http://boingboing.net/2014/01/27/nsa-and-ghcq-spying-on-your-sm.html) [government](http://www.huffingtonpost.co.uk/2014/02/27/gchq-spied-internet_n_4867664.html) [spying](http://news.cnet.com/8301-13578_3-57593339-38/nsa-docs-boast-now-we-can-wiretap-skype-video-calls/), apps need to build trust before asking for permissions. Without that trust, it’s only prudent for users to assume the worst and deny all permissions up front.

I hope these perpetual nags are just a fad that web and app developers move past soon. Otherwise, we’ve got some annoying years ahead of us.

[^hulu]: It reminds me of being served ads for Hulu Plus while I’m watching shows on Hulu Plus.
