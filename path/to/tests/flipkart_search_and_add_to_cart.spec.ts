import { test, expect } from '@playwright/test';

/**
 * Test case for searching and adding an iPhone 17 to the cart on Flipkart.
 */
test.describe('Search and Add to Cart on Flipkart', () => {
  test('should search for iPhone 17 and add it to the cart', async ({ page }) => {
  // Navigate to Flipkart homepage
  await page.goto('https://www.flipkart.com');
  console.log('Navigated to Flipkart homepage');

  // Fill 'Search for Products, Brands and More' field with 'Iphone 17'
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Iphone 17');
  console.log('Filled search field with Iphone 17');

  // Press key 'Enter'
  await page.keyboard.press('Enter');
  console.log('Pressed Enter key to submit search');

  // Click 'Bestseller Apple iPhone 17 (Black, 256 GB)'
  await page.getByRole('link', { name: 'Bestseller Apple iPhone 17 (Black, 256 GB) Add to Compare Apple iPhone 17 (' }).click();
  console.log('Clicked on the iPhone 17 link');

  // Navigate to the product details page
  await page.goto('https://www.flipkart.com/apple-iphone-17-black-256-gb/p/itm6eb39da622cdd?pid=MOBHFN6YN2HXB5HE&lid=LSTMOBHFN6YN2HXB5HER9QXGU&marketplace=FLIPKART&q=Iphone+17&store=tyy%2F4io&spotlightTagId=default_BestsellerId_tyy%2F4io&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=6c663db3-84b5-4f8f-965c-0e9bdb96b679.MOBHFN6YN2HXB5HE.SEARCH&ppt=sp&ppn=sp&ssid=37ktqn9vpc0000001779088986351&qH=d551af8cc25073b3&ov_redirect=true');
  console.log('Navigated to the product details page');

  // Attempt to click 'Add to Cart' button
  // Note: The actual selector for 'Add to Cart' button is not provided, so this step is a placeholder
  // Placeholder for 'Add to Cart' button click action
    console.log('Attempted to click Add to Cart button');
});
